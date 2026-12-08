import http from 'node:http';
import https from 'node:https';
import { docker, jsonOutput } from './process.mjs';
import path from 'node:path';

export function request(target, host, pathname) {
  return new Promise((resolve, reject) => {
    const url = new URL(pathname, target);
    const transport = url.protocol === 'https:' ? https : http;
    const req = transport.get(url, { headers: { Host: host }, timeout: 7000 }, response => {
      const chunks = []; let size = 0;
      response.on('data', chunk => { size += chunk.length; if (size > 8 * 1024 * 1024) req.destroy(new Error('size')); else chunks.push(chunk); });
      response.on('end', () => resolve({ status: response.statusCode, headers: response.headers, body: Buffer.concat(chunks).toString() }));
      response.on('error', reject);
    });
    const deadline = setTimeout(() => req.destroy(new Error('timeout')), 8000);
    req.on('timeout', () => req.destroy(new Error('timeout')));
    req.on('error', reject);
    req.on('close', () => clearTimeout(deadline));
  });
}
export async function verifyStatic(config, fetcher = request) {
  const check = (value, reason) => { if (!value) throw new Error(reason); };
  const get = async (pathname, status = 200) => {
    const result = await fetcher(config.environment === 'production' ? config.url : config.target, new URL(config.url).host, pathname);
    check(result.status === status, 'http');
    check(!result.headers['set-cookie'], 'cookies');
    return result;
  };
  const html = await get('/');
  const kind = config.kind === 'pwa' ? 'app' : 'website';
  check(html.body.includes(`name="${kind}-build" content="${config.buildId}"`), 'html');
  if (kind === 'website') {
    check(html.body.includes('data-website-hello') && /no-store/.test(html.headers['cache-control'] || ''), 'ssr');
    await get('/_content', 404); await get('/_session', 404);
  } else {
    for (const pathname of ['/', '/manifest.webmanifest', '/sw.js', '/offline.html']) {
      const r = await get(pathname), cache = r.headers['cache-control'] || '';
      check(/no-cache|no-store|max-age=0/.test(cache) && !cache.includes('immutable'), 'cache');
      if (pathname.endsWith('webmanifest')) {
        const manifest = JSON.parse(r.body);
        check(manifest.name === config.name && manifest.start_url === '/' && manifest.scope === '/' && /json|manifest/.test(r.headers['content-type'] || ''), 'manifest');
        for (const size of [192, 512]) { check(manifest.icons?.some(icon => icon.src === `/icons/icon-${size}.png`), 'icons'); await get(`/icons/icon-${size}.png`); }
      }
      if (pathname === '/sw.js') check(r.body.includes('SKIP_WAITING') && /javascript/.test(r.headers['content-type'] || ''), 'worker');
      if (pathname === '/offline.html') check(r.body.includes('<title>Sem conexão</title>'), 'offline');
    }
    check(/^assets\/[\w.-]+\.js$/.test(config.asset || ''), 'asset');
    const asset = await get('/' + config.asset);
    check(asset.body.includes(config.buildId) && (asset.headers['cache-control'] || '').includes('immutable'), 'asset');
    await get('/assets/__foundation_missing__.js', 404);
  }
  const api = await get('/api/v1/__foundation_missing__', 404);
  check(!api.body.includes('app-build') && !api.body.includes('website-build'), 'api');
  await get('/index.php', 404); await get('/.env', 403);
  return { status: 'ok', checks: kind === 'app' ? { 'html-build': 'ok', 'manifest-worker-offline': 'ok', 'cache-headers': 'ok' } : { 'ssr-build': 'ok', 'no-backend': 'ok' } };
}
export async function verifyWithoutBackend(c, d, kind, build) {
  const result = await docker(['run', '--rm', '-i', '--network', c.DOCKER_NETWORK,
    '--mount', `type=bind,source=${d.mapping.toHost(path.join(c.root, 'scripts/bootstrap'))},target=/checks,readonly`,
    'node:22-alpine', 'node', '/checks/verify-static.mjs'], {
    input: JSON.stringify({ kind, url: kind === 'pwa' ? c.appUrl : c.websiteUrl, target: c.NGINX_INTERNAL_URL, environment: c.APP_ENV, name: c.PROJECT_NAME, buildId: build.buildId, asset: build.entry }),
    label: 'HTTP sem backend', allowFailure: true,
  });
  try { return result.code === 0 ? jsonOutput(result, 'HTTP sem backend') : null; } catch { return null; }
}
