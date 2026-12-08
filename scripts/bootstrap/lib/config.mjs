import path from 'node:path';
import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { requireThat, FoundationError } from './errors.mjs';
const runtime = process.env.FOUNDATION_RUNTIME_PACKAGE || fileURLToPath(new URL('../executor/package.json', import.meta.url));
const { parse } = createRequire(runtime)('dotenv');
const { getDomain } = createRequire(runtime)('tldts');
export { parse as parseDotenv };
export const schema = 1;
export function args(argv) {
  const result = { force: false };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--force') result.force = true;
    else if (argv[i] === '--project' && argv[i + 1]) result.project = argv[++i];
    else throw new FoundationError('Argumentos aceitos: --project CAMINHO [--force].');
  }
  requireThat(result.project && path.isAbsolute(result.project), 'Informe --project com caminho absoluto dentro do executor.');
  return result;
}
export async function contained(target, allowed) {
  const realRoot = await fs.realpath(allowed);
  const realTarget = await fs.realpath(target);
  requireThat(realTarget !== realRoot && realTarget.startsWith(realRoot + path.sep), 'Projeto fora da raiz permitida.');
  return realTarget;
}
export function parseCentral(raw) {
  requireThat(!raw.includes('\0'), 'Configuração contém byte inválido.');
  // dotenv is data, never a shell program; reject duplicate names and malformed lines.
  const names = new Set();
  let quote = null;
  for (const line of raw.split(/\r?\n/)) {
    if (quote) { if (line.includes(quote)) quote = null; continue; }
    if (!line.trim() || line.trimStart().startsWith('#')) continue;
    const match = line.match(/^\s*([A-Z][A-Z0-9_]*)\s*=\s*(.*)$/);
    requireThat(match, 'Linha inválida no arquivo central (use NOME=valor).');
    requireThat(!names.has(match[1]), `Campo duplicado: ${match[1]}.`); names.add(match[1]);
    const v = match[2];
    if (/^["'`]/.test(v) && !v.slice(1).includes(v[0])) quote = v[0];
  }
  requireThat(!quote, 'Aspas não fechadas no arquivo central.');
  return parse(raw);
}
const nonempty = (value, name) => { requireThat(typeof value === 'string' && value.trim().length, `Preencha ${name}.`); return value.trim(); };
const port = (value, name) => { requireThat(/^\d+$/.test(value || '') && +value > 0 && +value <= 65535, `${name} inválida.`); return +value; };
export function validate(input, root) {
  const c = { ...input, root };
  for (const key of ['LOCAL_DOMAIN', 'DEV_PORT', 'PREVIEW_PORT', 'PRODUCTION_URL']) requireThat(!Object.hasOwn(input, key), `Campo antigo ${key}: use PWA_${key}.`);
  c.PROJECT_SLUG = nonempty(c.PROJECT_SLUG, 'PROJECT_SLUG');
  requireThat(/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(c.PROJECT_SLUG), 'PROJECT_SLUG deve usar letras minúsculas, números e hífens.');
  requireThat(path.basename(root) === c.PROJECT_SLUG, 'PROJECT_SLUG deve coincidir com o nome da pasta. Não houve renomeação.');
  c.PROJECT_NAME = nonempty(c.PROJECT_NAME, 'PROJECT_NAME');
  requireThat(['local', 'production'].includes(c.APP_ENV), 'APP_ENV obrigatório: local ou production.');
  for (const key of ['PWA_ENABLED', 'ADMIN_ENABLED', 'WEBSITE_ENABLED', 'BACKEND_ENABLED']) {
    requireThat(c[key] === undefined || ['true', 'false'].includes(String(c[key])), `${key} deve ser true ou false.`);
    c[key] = c[key] === undefined || String(c[key]) === 'true';
  }
  requireThat(c.PWA_ENABLED || c.ADMIN_ENABLED || c.WEBSITE_ENABLED, 'Habilite ao menos uma interface.');
  requireThat(!c.ADMIN_ENABLED || c.BACKEND_ENABLED, 'ADMIN_ENABLED=true exige BACKEND_ENABLED=true (Laravel/MySQL).');
  c.CONTAINER_PROJECTS_ROOT ||= '/var/www';
  requireThat(path.isAbsolute(c.CONTAINER_PROJECTS_ROOT), 'CONTAINER_PROJECTS_ROOT deve ser absoluto.');
  c.composeFile = path.resolve(root, c.INFRA_COMPOSE_PATH || '../infra/docker-compose.yml');
  c.PHP_SERVICE ||= 'php-fpm'; c.NGINX_SERVICE ||= 'nginx'; c.DOCKER_NETWORK ||= 'infra_network';
  for (const key of [...(c.BACKEND_ENABLED ? ['PHP_SERVICE'] : []), 'NGINX_SERVICE', 'DOCKER_NETWORK']) requireThat(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/.test(c[key]), `${key} inválido.`);
  c.NGINX_CERT_NAME = (c.NGINX_CERT_NAME || '').trim();
  requireThat(!c.NGINX_CERT_NAME || /^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,252}$/.test(c.NGINX_CERT_NAME), 'NGINX_CERT_NAME deve ser somente o nome do certificado, sem caminho ou espaços.');
  c.NGINX_INTERNAL_URL ||= 'http://nginx';
  let target; try { target = new URL(c.NGINX_INTERNAL_URL); } catch { throw new FoundationError('NGINX_INTERNAL_URL inválida.'); }
  requireThat(['http:', 'https:'].includes(target.protocol) && !target.username && !target.password && target.pathname === '/' && !target.search && !target.hash, 'NGINX_INTERNAL_URL deve ser HTTP(S), sem credenciais.');
  const domain = (value, name) => { requireThat(/^(?=.{1,253}$)[a-z0-9]+(?:[.-][a-z0-9]+)*$/.test(value), `${name} inválido.`); return value; };
  const origin = (value, name, noPort = true) => {
    let url; try { url = new URL(value); } catch { throw new FoundationError(`Produção exige ${name} HTTPS válida.`); }
    requireThat(url.protocol === 'https:' && !url.username && !url.password && url.pathname === '/' && !url.search && !url.hash && (!noPort || !url.port), `${name} deve ser uma origem HTTPS, sem caminho, parâmetros ou credenciais.`);
    return url.origin;
  };
  const baseLocal = (c.PWA_ENABLED && c.PWA_LOCAL_DOMAIN) || c.PROJECT_SLUG + '.localhost';
  const baseProduction = c.PWA_PRODUCTION_URL || `https://${c.PROJECT_SLUG}.invalid`;
  c.appUrl = ''; c.adminUrl = ''; c.websiteUrl = '';
  const ports = [], hosts = [];
  if (c.PWA_ENABLED) {
    c.PWA_LOCAL_DOMAIN = domain(baseLocal, 'PWA_LOCAL_DOMAIN');
    c.PWA_DEV_PORT = port(c.PWA_DEV_PORT, 'PWA_DEV_PORT'); c.PWA_PREVIEW_PORT = port(c.PWA_PREVIEW_PORT, 'PWA_PREVIEW_PORT');
    ports.push(c.PWA_DEV_PORT, c.PWA_PREVIEW_PORT);
    c.appUrl = c.APP_ENV === 'production' ? origin(c.PWA_PRODUCTION_URL, 'PWA_PRODUCTION_URL', false) : 'http://' + c.PWA_LOCAL_DOMAIN;
    hosts.push(new URL(c.appUrl).hostname);
  }
  for (const [area, prefix, defaults] of [['admin', 'ADMIN', [5182, 5183]], ['website', 'WEBSITE', [5184]]]) {
    if (!c[prefix + '_ENABLED']) continue;
    c[prefix + '_LOCAL_DOMAIN'] = domain(c[prefix + '_LOCAL_DOMAIN'] || area + '.' + baseLocal, prefix + '_LOCAL_DOMAIN');
    for (const [index, kind] of (prefix === 'ADMIN' ? ['DEV', 'PREVIEW'] : ['DEV']).entries()) {
      c[prefix + '_' + kind + '_PORT'] = port(c[prefix + '_' + kind + '_PORT'] || String(defaults[index]), prefix + '_' + kind + '_PORT');
      ports.push(c[prefix + '_' + kind + '_PORT']);
    }
    // Derivation only uses an active PWA; another interface alone needs its own production URL.
    const url = c[prefix + '_PRODUCTION_URL'] || (c.PWA_ENABLED ? 'https://' + area + '.' + new URL(baseProduction).hostname : '');
    c[area + 'Url'] = c.APP_ENV === 'production' ? origin(url, prefix + '_PRODUCTION_URL') : 'http://' + c[prefix + '_LOCAL_DOMAIN'];
    hosts.push(new URL(c[area + 'Url']).hostname);
  }
  requireThat(new Set(ports).size === ports.length, 'As portas das interfaces habilitadas devem ser diferentes.');
  requireThat(new Set(hosts).size === hosts.length, 'As interfaces habilitadas devem ter domínios distintos.');
  // APP_URL remains a Laravel origin when the PWA is absent; it is not a published PWA.
  c.backendUrl = c.appUrl || c.websiteUrl || c.adminUrl;
  c.CLIENT_SESSION_DOMAIN = '';
  if (c.BACKEND_ENABLED) {
    const clientHosts = [c.PWA_ENABLED && c.appUrl, c.WEBSITE_ENABLED && c.websiteUrl].filter(Boolean).map(url => new URL(url).hostname);
    if (clientHosts.length) {
      const common = clientHosts[0].split('.');
      while (common.length && !clientHosts.every(host => host === common.join('.') || host.endsWith('.' + common.join('.')))) common.shift();
      const scope = (input.CLIENT_SESSION_DOMAIN || (clientHosts.length > 1 ? common.join('.') : '')).replace(/^\./, '');
      if (scope) {
        const localScope = c.APP_ENV === 'local' && scope.endsWith('.localhost') && scope !== 'localhost';
        requireThat(/^[a-z0-9]+(?:[.-][a-z0-9]+)*$/.test(scope) && clientHosts.every(host => host === scope || host.endsWith('.' + scope)) && (localScope || Boolean(getDomain(scope, { allowPrivateDomains: true }))), 'PWA e website exigem domínio de sessão comum válido. Confira CLIENT_SESSION_DOMAIN; não use sufixo público ou domínios de projetos diferentes.');
      }
      c.CLIENT_SESSION_DOMAIN = scope;
    }
    c.DB_HOST = nonempty(c.DB_HOST, 'DB_HOST');
    requireThat(!/[;\r\n\0]/.test(c.DB_HOST), 'DB_HOST inválido.');
    c.DB_PORT = port(c.DB_PORT || '3306', 'DB_PORT');
    c.DB_USERNAME = nonempty(c.DB_USERNAME, 'DB_USERNAME');
    requireThat(Object.hasOwn(c, 'DB_PASSWORD'), 'Informe DB_PASSWORD (inclusive vazio quando intencional).');
  }
  c.DB_DATABASE ||= c.PROJECT_SLUG.replaceAll('-', '_'); c.DB_TEST_DATABASE ||= c.DB_DATABASE + '_test';
  if (c.BACKEND_ENABLED) {
    for (const key of ['DB_DATABASE', 'DB_TEST_DATABASE']) requireThat(/^[a-zA-Z][a-zA-Z0-9_]{0,63}$/.test(c[key]), `${key} deve ser identificador MySQL simples de até 64 caracteres.`);
    requireThat(c.DB_DATABASE.toLowerCase() !== c.DB_TEST_DATABASE.toLowerCase(), 'Banco de testes deve ser diferente do principal.');
  }
  c.APP_LOCALE ||= 'pt_BR'; c.APP_TIMEZONE ||= 'UTC'; c.DISPLAY_TIMEZONE ||= 'America/Sao_Paulo';
  requireThat(/^[a-z]{2}(?:[_-][A-Z]{2})?$/.test(c.APP_LOCALE), 'APP_LOCALE inválido.');
  for (const key of ['APP_TIMEZONE', 'DISPLAY_TIMEZONE']) { try { new Intl.DateTimeFormat('pt-BR', { timeZone: c[key] }); } catch { throw new FoundationError(`${key} inválido.`); } }
  if (c.BACKEND_ENABLED) {
  // Missing provider preserves existing installations. Only the selected transport is required.
  c.MAIL_PROVIDER ??= 'smtp';
  requireThat(['smtp', 'brevo'].includes(c.MAIL_PROVIDER), 'MAIL_PROVIDER deve ser smtp ou brevo.');
  c.SMTP_HOST ||= ''; c.SMTP_USER ||= ''; c.SMTP_PASS ||= ''; c.BREVO_API_KEY ||= '';
  c.MAIL_FROM_ADDRESS ||= c.MAIL_PROVIDER === 'smtp' ? (c.SMTP_FROM_ADDRESS || c.SMTP_USER) : '';
  c.MAIL_FROM_NAME ||= (c.MAIL_PROVIDER === 'smtp' && c.SMTP_FROM_NAME) || c.PROJECT_NAME;
  if (c.MAIL_PROVIDER === 'smtp') {
    c.SMTP_PORT = port(c.SMTP_PORT || '587', 'SMTP_PORT');
    c.SMTP_SCHEME ||= c.SMTP_PORT === 465 ? 'smtps' : 'smtp';
    requireThat(['smtp', 'smtps'].includes(c.SMTP_SCHEME), 'SMTP_SCHEME deve ser smtp ou smtps.');
    if (c.SMTP_HOST) {
      requireThat(/^[a-zA-Z0-9.-]+$/.test(c.SMTP_HOST), 'SMTP_HOST inválido.');
      requireThat(c.SMTP_USER && c.SMTP_PASS, 'Configure SMTP_USER e SMTP_PASS.');
    }
  } else {
    requireThat(Boolean(c.BREVO_API_KEY) && !/\s/.test(c.BREVO_API_KEY), 'Configure BREVO_API_KEY válida.');
  }
  c.mailEnabled = c.MAIL_PROVIDER === 'brevo' || Boolean(c.SMTP_HOST);
  if (c.mailEnabled) requireThat(/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(c.MAIL_FROM_ADDRESS), 'Configure MAIL_FROM_ADDRESS válido (SMTP_FROM_ADDRESS permanece compatível com SMTP).');
  c.SESSION_LIFETIME ||= '120'; requireThat(/^\d+$/.test(c.SESSION_LIFETIME) && +c.SESSION_LIFETIME > 0, 'SESSION_LIFETIME deve ser inteiro positivo.');
  }
  if (c.PWA_ENABLED) {
  c.PWA_SHORT_NAME ||= c.PROJECT_NAME; c.PWA_DESCRIPTION ||= 'Descrição do aplicativo';
  c.PWA_THEME_COLOR ||= '#007aff'; c.PWA_BACKGROUND_COLOR ||= '#ffffff';
  for (const key of ['PWA_THEME_COLOR', 'PWA_BACKGROUND_COLOR']) requireThat(/^#[0-9a-fA-F]{6}$/.test(c[key]), `${key} deve usar #RRGGBB.`);
  }
  for (const [key, value] of Object.entries(c)) if (typeof value === 'string') requireThat(!/[\r\n\0]/.test(value), `${key} não aceita múltiplas linhas.`);

  c.base = c.PROJECT_SLUG.replaceAll('-', '_'); c.nodeService = c.PROJECT_SLUG + '-node';
  c.vendorVolume = c.base + '_vendor'; c.modulesVolume = c.base + '_node_modules';
  c.shared = path.join(root, 'shared'); c.admin = path.join(root, 'admin'); c.adminNodeService = c.PROJECT_SLUG + '-admin-node'; c.adminModulesVolume = c.base + '_admin_node_modules';
  c.website = path.join(root, 'website'); c.websiteService = c.PROJECT_SLUG + '-website-node'; c.websiteModulesVolume = c.base + '_website_node_modules';
  c.backend = path.join(root, 'backend'); c.frontend = path.join(root, 'pwa');
  c.sessionCookie = c.base + '_session';
  const origins = [];
  if (c.BACKEND_ENABLED) {
    for (const [enabled, url, local, dev, preview] of [[c.PWA_ENABLED, c.appUrl, c.PWA_LOCAL_DOMAIN, c.PWA_DEV_PORT, c.PWA_PREVIEW_PORT], [c.WEBSITE_ENABLED, c.websiteUrl, c.WEBSITE_LOCAL_DOMAIN, c.WEBSITE_DEV_PORT]]) {
      if (!enabled) continue;
      origins.push(new URL(url).host);
      if (c.APP_ENV === 'local') origins.push(...['localhost', '127.0.0.1', local].flatMap(host => [dev, preview].filter(Boolean).map(port => `${host}:${port}`)));
    }
  }
  c.stateful = [...new Set(origins)].join(',');
  c.clientSessionCookie = c.sessionCookie + '_client';
  return c;
}
export async function load(root) {
  let raw; try { raw = await fs.readFile(path.join(root, '.env.foundation'), 'utf8'); } catch { throw new FoundationError('Crie .env.foundation a partir do exemplo e preencha a configuração privada localmente.'); }
  const c = validate(parseCentral(raw), root);
  await contained(root, c.CONTAINER_PROJECTS_ROOT);
  return c;
}
