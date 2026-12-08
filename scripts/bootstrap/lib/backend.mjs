import fs from 'node:fs/promises';
import path from 'node:path';
import { progress } from './progress.mjs';
import { phpExec } from './docker.mjs';
import { synchronizeEnvs, hash } from './files.mjs';
import { docker, jsonOutput } from './process.mjs';
import { FoundationError, requireThat, httpFailure } from './errors.mjs';

export async function prepareBackend(c, d, options, state, save) {
  if (c.APP_ENV === 'production') requireThat(options.force, 'Produção: migrations exigem --force explícito. Nenhuma instalação/configuração backend foi alterada.');
  state.phase = 'backend-install'; state.pending = []; await save();
  const version = (await phpExec(c, d, ['php', '-r', 'echo PHP_VERSION;'], undefined, 'Versão PHP')).stdout.trim();
  requireThat(/^8\.2\./.test(version), 'Esta fundação exige PHP 8.2.x; não será substituído automaticamente.');
  const modules = (await phpExec(c, d, ['php', '-m'], undefined, 'Extensões PHP')).stdout.toLowerCase().split(/\r?\n/);
  for (const module of ['ctype', 'curl', 'dom', 'fileinfo', 'mbstring', 'openssl', 'pdo', 'pdo_mysql', 'session', 'tokenizer', 'xml']) requireThat(modules.includes(module), `Extensão PHP ausente: ${module}.`);
  const composer = (await phpExec(c, d, ['composer', '--version', '--no-ansi'], undefined, 'Composer existente')).stdout;
  requireThat(/Composer version 2\./.test(composer), 'Composer 2 necessário no PHP-FPM existente.');
  await synchronizeEnvs(c);
  await phpExec(c, d, ['php', path.join(c.root, 'scripts/bootstrap/php/permissions.php')], undefined, 'Permissões do projeto');
  await phpExec(c, d, ['php', '-r', "foreach (['config.php','packages.php','services.php','events.php','routes-v7.php'] as $name) { $file='bootstrap/cache/'.$name; if(is_file($file)&&!unlink($file)){exit(1);} }"], undefined, 'Limpeza dos caches gerados antes de atualizar dependências');
  const lockfile = await fs.readFile(path.join(c.backend, 'composer.lock'), 'utf8');
  const fingerprint = hash(lockfile + '\n' + c.APP_ENV);
  const actualVendor = jsonOutput(await phpExec(c, d, ['php', '-r', "echo json_encode(['marker'=>is_file('vendor/.foundation-lock')?trim(file_get_contents('vendor/.foundation-lock')):'','metadata'=>is_file('vendor/composer/installed.json')&&is_file('vendor/autoload.php')]);"], undefined, 'Estado efetivo do volume vendor'), 'Estado vendor');
  const installed = actualVendor.marker, metadata = actualVendor.metadata;
  if (installed !== fingerprint || !metadata) {
    progress.info('Instalando dependências PHP pelo composer.lock.');
    await phpExec(c, d, ['composer', 'install', '--no-interaction', '--prefer-dist', '--no-progress', '--optimize-autoloader', ...(c.APP_ENV === 'production' ? ['--no-dev'] : [])], undefined, 'Instalação Composer');
    await phpExec(c, d, ['php', '-r', "if(file_put_contents('vendor/.foundation-lock',stream_get_contents(STDIN))===false){exit(1);}"], fingerprint + '\n', 'Marcador de dependências no volume vendor');
  } else progress.info('Dependências PHP inalteradas; instalação preservada.');
  await phpExec(c, d, ['composer', 'check-platform-reqs', ...(c.APP_ENV === 'production' ? ['--no-dev'] : [])], undefined, 'Plataforma PHP/Composer');
  const databases = await docker(['exec', '-i', '--workdir', c.backend, d.php.Id, 'php', path.join(c.root, 'scripts/bootstrap/php/databases.php')], {
    input: JSON.stringify({ host: c.DB_HOST, port: c.DB_PORT, username: c.DB_USERNAME, password: c.DB_PASSWORD, database: c.DB_DATABASE, testDatabase: c.DB_TEST_DATABASE }), label: 'Conexão/criação de bancos com a conta existente', allowFailure: true,
  });
  if (databases.code !== 0) throw new FoundationError(databases.code === 2 ? 'Banco ausente sem permissão de criação. Crie os bancos informados no central manualmente com a conta existente e repita.' : 'Conexão aos bancos falhou. Confira os valores privados e a rede; nenhuma credencial será exibida.', databases.code === 2 ? 2 : 1);
  jsonOutput(databases, 'Verificação dos bancos');
  await phpExec(c, d, ['php', 'artisan', 'config:clear', '--no-interaction'], undefined, 'Limpeza de configuração em processo separado');
  await phpExec(c, d, ['php', path.join(c.root, 'scripts/bootstrap/php/verify-runtime.php')], JSON.stringify({ environment: c.APP_ENV, name: c.PROJECT_NAME, url: c.backendUrl, timezone: c.APP_TIMEZONE, host: c.DB_HOST, port: c.DB_PORT, database: c.DB_DATABASE, username: c.DB_USERNAME, password: c.DB_PASSWORD, queue: 'database', cookie: c.sessionCookie, stateful: c.stateful, interfaces: { pwa: c.PWA_ENABLED, admin: c.ADMIN_ENABLED, website: c.WEBSITE_ENABLED }, website: c.websiteUrl, clientCookie: c.clientSessionCookie, clientDomain: c.CLIENT_SESSION_DOMAIN }), 'Conferência da configuração efetiva antes de migrations');
  progress.info('Sincronizando caches e migrations pendentes.');
  await phpExec(c, d, ['php', 'artisan', 'app:sync', '--no-interaction', ...(options.force ? ['--force'] : [])], undefined, 'app:sync');
  await phpExec(c, d, ['php', path.join(c.root, 'scripts/bootstrap/php/permissions.php')], undefined, 'Permissões finais');
  let evidence = { checks: {} };
  if (c.PWA_ENABLED || c.WEBSITE_ENABLED) {
  const verify = await docker(['exec', '-i', '--workdir', c.backend, d.php.Id, 'php', path.join(c.root, 'scripts/bootstrap/php/verify-http.php')], {
    input: JSON.stringify({ target: c.NGINX_INTERNAL_URL, url: c.backendUrl, origins: c.stateful.split(','), environment: c.APP_ENV, clientCookie: c.clientSessionCookie, clientDomain: c.CLIENT_SESSION_DOMAIN }),
    label: 'HTTP via Nginx, diagnóstico e CSRF', allowFailure: true, timeout: 900000,
  });
  if (verify.code !== 0) throw new FoundationError(httpFailure(verify.stdout));
  evidence = jsonOutput(verify, 'Verificação HTTP');
  requireThat(evidence.status === 'ok', 'Integração HTTP não foi validada.');
  }
  return { version, lockfile, evidence };
}
