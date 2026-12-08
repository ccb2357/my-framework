import test from 'node:test';
import assert from 'node:assert/strict';
import { verifyStatic } from '../lib/http.mjs';

function fixture(change = () => {}) {
  const config = { kind: 'pwa', environment: 'production', target: 'http://nginx', url: 'https://pwa.example.com', name: 'Example', buildId: 'test-build', asset: 'assets/test.js' };
  const seen = [];
  const manifest = { name: 'Example', scope: '/', start_url: '/', icons: [192, 512].map(n => ({ src: `/icons/icon-${n}.png` })) };
  const resources = {
    '/': ['<meta name="app-build" content="test-build">', 'text/html'],
    '/manifest.webmanifest': [JSON.stringify(manifest), 'application/manifest+json'],
    '/sw.js': ['SKIP_WAITING', 'application/javascript'],
    '/offline.html': ['<title>Sem conexão</title>', 'text/html'],
    '/assets/test.js': ['test-build', 'application/javascript'],
    '/icons/icon-192.png': ['PNG', 'image/png'], '/icons/icon-512.png': ['PNG', 'image/png'],
  };
  return { config, seen, fetcher: async (target, host, pathname) => {
    seen.push({ target, host, pathname });
    const item = resources[pathname];
    const r = { status: item ? 200 : pathname === '/.env' ? 403 : 404, headers: { 'content-type': item?.[1] || 'text/html', 'cache-control': pathname.startsWith('/assets/') && item ? 'public, immutable' : 'no-cache' }, body: item?.[0] || 'Not found' };
    change(r, pathname);
    return r;
  } };
}
test('standalone PWA HTTP validates installable artifacts and never requests Laravel health or sessions', async () => {
  const f = fixture(); assert.equal((await verifyStatic(f.config, f.fetcher)).status, 'ok');
  assert.ok(f.seen.every(x => x.target === f.config.url && x.host === 'pwa.example.com'));
  assert.ok(!f.seen.some(x => ['/up', '/status', '/sanctum/csrf-cookie', '/api/v1/status'].includes(x.pathname)));
});
test('bad cache, stale build, redirected response, cookie and SPA fallback for API fail the HTTP contract', async () => {
  for (const change of [
    (r, p) => { if (p === '/sw.js') r.headers['cache-control'] = 'immutable'; },
    (r, p) => { if (p === '/') r.body = 'old build'; },
    (r, p) => { if (p === '/') r.status = 301; },
    (r, p) => { if (p === '/') r.headers['set-cookie'] = 'private'; },
    (r, p) => { if (p.startsWith('/api/')) { r.status = 200; r.body = 'app-build'; } },
  ]) { const f = fixture(change); await assert.rejects(verifyStatic(f.config, f.fetcher)); }
});
