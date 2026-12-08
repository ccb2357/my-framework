import { prepareBackend } from './lib/backend.mjs';
import { verifyWithoutBackend } from './lib/http.mjs';
import { progress } from './lib/progress.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
import { args, load, schema } from './lib/config.mjs';
import { FoundationError, requireThat } from './lib/errors.mjs';
import { docker, jsonOutput } from './lib/process.mjs';
import { discover, infraProblems, checkPorts } from './lib/docker.mjs';
import { installFrontend, buildFrontend, installAdmin, buildAdmin } from './lib/frontend.mjs';
import { prepareWebsite, activateWebsite } from './lib/website.mjs';
import { generate, siteApplied } from './lib/templates.mjs';
import { identity, checkIdentity, hash, readOptional, writeAtomic } from './lib/files.mjs';
let lock, stateFile, state;
async function save() { if (stateFile && state) await writeAtomic(stateFile, JSON.stringify(state, null, 2) + '\n', 0o600); }
try {
  const options = args(process.argv.slice(2));
  const c = await load(options.project);
  lock = path.join(c.root, '.foundation-bootstrap.lock');
  try { await fs.mkdir(lock); } catch { lock = undefined; throw new FoundationError('Outra execução ou lock pendente. Confira se não há bootstrap ativo antes de remover .foundation-bootstrap.lock.'); }
  stateFile = path.join(c.root, '.foundation-state.json');
  const saved = await readOptional(stateFile, '{}');
  try { state = JSON.parse(saved); } catch { throw new FoundationError('Estado local inválido. Preserve-o para diagnóstico; não reinicialize identidade automaticamente.'); }
  checkIdentity(state, c);
  const selectedIdentity = identity(c);
  if (!c.BACKEND_ENABLED && state.identity) { selectedIdentity.database = state.identity.database; selectedIdentity.testDatabase = state.identity.testDatabase; }
  state = { ...state, schema, backendInitialized: state.backendInitialized ?? Boolean(state.identity && (!state.components || state.components.backend)), identity: selectedIdentity, components: { pwa: c.PWA_ENABLED, admin: c.ADMIN_ENABLED, website: c.WEBSITE_ENABLED, backend: c.BACKEND_ENABLED }, release: '2.0.0', completeFoundation: false, startedAt: new Date().toISOString() };
  progress.title(c.PROJECT_SLUG, c.APP_ENV);
  progress.step("Infraestrutura e configuração");
  const d = await discover(c);
  if (state.composeProject) requireThat(state.composeProject === d.project, 'Identidade da infraestrutura Compose mudou; revisar explicitamente.');
  state.composeProject = d.project;
  await generate(c, d);
  await checkPorts(c, d);
  const problems = infraProblems(c, d);
  const nginx = await docker(['exec', d.nginx.Id, 'nginx', '-T'], { label: 'Sintaxe/configuração Nginx' });
  if (!siteApplied(nginx.stdout + nginx.stderr, c)) problems.push('Aplicar/recarregar o bloco de site gerado no Nginx.');
  if (problems.length) {
    state.phase = 'infra-pending'; state.pending = problems; await save();
    progress.info(problems.map(x => '- ' + x).join('\n'));
    throw new FoundationError('Trechos deste ambiente em .foundation-installation.md, na raiz do projeto. Manual geral: instalacao-my-framework.md. Aplique manualmente, valide/recrie somente os serviços necessários e repita o comando.', 2);
  }
  const steps = [c.BACKEND_ENABLED && 'Backend', c.PWA_ENABLED && 'PWA', c.ADMIN_ENABLED && 'Administrativo', c.WEBSITE_ENABLED && 'Website', 'Conclusão'].filter(Boolean);
  let step = 0;
  const stage = name => progress.step(`[${++step}/${steps.length}] ${name}`);
  if (c.BACKEND_ENABLED) stage('Backend');
  const backend = c.BACKEND_ENABLED ? await prepareBackend(c, d, options, state, save) : null;
  let build, pwaEvidence, adminEvidence;
  if (c.PWA_ENABLED) {
  stage('PWA');
  state.phase = 'frontend-install'; await save();
  const frontendLock = await installFrontend(c, d);
  state.frontendLock = frontendLock;
  state.phase = 'frontend-build'; await save();
  build = await buildFrontend(c, d);
  if (c.BACKEND_ENABLED) {
  const verifyPwa = await docker(['exec', '-i', '--workdir', c.backend, d.php.Id, 'php', path.join(c.root, 'scripts/bootstrap/php/verify-pwa.php')], {
    input: JSON.stringify({ url: c.appUrl, target: c.NGINX_INTERNAL_URL, environment: c.APP_ENV, name: c.PROJECT_NAME, buildId: build.buildId, asset: build.entry }), label: 'HTTP PWA', allowFailure: true,
  });
  pwaEvidence = jsonOutput(verifyPwa, 'HTTP PWA');
  const reasons = ['http', 'html', 'cache', 'manifest', 'worker', 'offline', 'asset-path', 'asset-cache', 'api-route'];
  requireThat(verifyPwa.code === 0 && pwaEvidence.status === 'ok', 'PWA HTTP: ' + (reasons.includes(pwaEvidence.reason) ? pwaEvidence.reason : 'verificação falhou') + '. Confira build/Nginx no guia.');
  } else { pwaEvidence = await verifyWithoutBackend(c, d, 'pwa', build); requireThat(pwaEvidence?.status === 'ok', 'PWA HTTP sem backend: confira o build e Nginx.'); }
  state.frontendBuild = build.buildId;
  }
  if (c.ADMIN_ENABLED) {
  stage('Administrativo');
  state.phase = 'admin-install'; await save();
  state.adminLock = await installAdmin(c, d);
  state.phase = 'admin-build'; await save();
  const adminBuild = await buildAdmin(c, d);
  const verifyAdmin = await docker(['exec', '-i', '--workdir', c.backend, d.php.Id, 'php', path.join(c.root, 'scripts/bootstrap/php/verify-admin.php')], {
    input: JSON.stringify({ url: c.adminUrl, target: c.NGINX_INTERNAL_URL, environment: c.APP_ENV, buildId: adminBuild.buildId, files: adminBuild.files }), label: 'HTTP admin', allowFailure: true,
  });
  adminEvidence = jsonOutput(verifyAdmin, 'HTTP admin');
  requireThat(verifyAdmin.code === 0 && adminEvidence.status === 'ok', 'Admin HTTP: confira build e bloco Nginx administrativo no guia.');
  state.adminBuild = adminBuild.buildId;
  }
  if (c.WEBSITE_ENABLED) {
  stage('Website');
  state.phase = 'website-build'; await save();
  const websiteBuild = await prepareWebsite(c, d);
  state.websiteBuild = websiteBuild.buildId; state.websiteLock = websiteBuild.lock;
  state.phase = 'website-activation'; await save();
  const websiteEvidence = await activateWebsite(c, d, websiteBuild.buildId);
  state.websiteChecks = websiteEvidence.checks;
  }
  stage('Conclusão');
  progress.info('Componentes habilitados verificados via Nginx.');
  state.phase = 'interfaces-ready'; state.lastExitCode = 0; state.verifiedAt = new Date().toISOString();
  if (backend) { state.backendInitialized = true; state.phpVersion = backend.version; state.composerLock = hash(backend.lockfile); }
  state.checks = { ...(backend?.evidence.checks || {}), ...(pwaEvidence ? { pwa: pwaEvidence.checks } : {}), ...(adminEvidence ? { admin: adminEvidence.checks } : {}) };
  state.completeFoundation = false; state.pending = []; state.manualChecks = ['Conferir instalação e acesso nas interfaces habilitadas', ...(c.BACKEND_ENABLED ? ['Conferir recuperação de senha das contas habilitadas'] : []), ...(c.PWA_ENABLED ? ['Conferir instalação, offline e atualização da PWA em aparelho'] : [])]; await save();
  progress.success({ pwa: c.PWA_ENABLED ? c.appUrl : '', admin: c.ADMIN_ENABLED ? c.adminUrl : '', website: c.WEBSITE_ENABLED ? c.websiteUrl : '', build: build?.buildId });

} catch (error) {
  if (state) { state.phase = error.code === 2 ? 'manual-pending' : 'failed'; state.lastExitCode = error.code === 2 ? 2 : 1; await save().catch(() => {}); }
  progress.failure(error instanceof FoundationError ? error.message : 'Confira configuração, caminhos e acesso aos arquivos; detalhes privados não são exibidos.', error.code === 2 ? 2 : 1);
  process.exitCode = error.code === 2 ? 2 : 1;
} finally { progress.stop(); if (lock) await fs.rmdir(lock).catch(() => {}); }
