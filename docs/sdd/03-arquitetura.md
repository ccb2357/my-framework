# Arquitetura

My Framework reúne PWA, website e admin independentes, com Laravel/MySQL compartilhados e infraestrutura Docker externa ao repositório. Versões efetivas ficam nos manifests/lockfiles; instalação e comandos no [manual da raiz](../../instalacao-my-framework.md).

## Planejamento por componentes

`validate()` normaliza os quatro campos `*_ENABLED` (ausente = true) antes de validar os recursos específicos. Pelo menos uma interface é obrigatória; admin sem backend é rejeitado. Laravel e MySQL não possuem seletores separados. Configurações de componentes inativos não são exigidas nem derivam hosts publicados.

O bootstrap descobre Compose/caminhos pelo PHP-FPM quando backend está ativo e pelo Nginx quando está inativo, preservando labels e mapeamento host↔contêiner. Geração e pré-validação consideram somente serviços, mounts, volumes, portas e sites habilitados. `siteApplied()` compara somente esses sites. Não altera automaticamente Compose/Nginx nem remove ou para recursos desabilitados.

`lib/backend.mjs` concentra PHP/Composer, env, bancos, migrations e verificações Laravel; não é chamado sem backend. Nesse modo `lib/http.mjs`/`verify-static.mjs` verificam a PWA ou SSR por Node temporário, sem PHP ou conexão MySQL: build, cache, manifest/worker/offline/ícones e assets da PWA, ou HTML SSR; caminhos técnicos retornam 404 sem fallback SPA. HTTPS valida certificados e não segue redirecionamento. Erros descartam corpos e diagnósticos privados.

Flags públicas `backendEnabled` entram por whitelist e no hash dos builds. PWA desabilita proxy/API, rotas e consultas de autenticação/diagnóstico. Website sem backend bloqueia rotas/bridges de conta e conteúdo, inclusive requisições diretas, e não consulta Laravel no SSR. O backend limita os contextos de host às interfaces habilitadas. CSS e componentes continuam separados.

Seleção é registrada em `state.components`, fora da identidade de slug/pasta/volumes. `backendInitialized` preserva a proteção dos bancos após inicialização; a primeira ativação de um backend pode informar seus bancos. Desativação preserva a identidade anterior para impedir troca silenciosa ao reativar. Artefatos/estado antigo de um componente desabilitado podem permanecer no disco e não contam como verificação atual.

## Organização

| Área | Responsabilidade |
| --- | --- |
| `pwa/` | Vue/Framework7 e Vite. `src/main.js`, `App.vue` e `routes.js` inicializam a aplicação; páginas, componentes, serviços, formulários e CSS ficam em `src/`. Roteamento oficial Framework7. |
| `website/` | Nuxt SSR: páginas em `app/pages/`, layouts/componentes/formulários em `app/`, bridges e integrações de servidor em `server/`. Runtime Node permanente. |
| `admin/` | Vue/shadcn-vue/Tailwind e Vite; entrada, componentes, serviços, dependências e build próprios. Login e Dashboard protegida. |
| `backend/` | Laravel: rotas, middlewares, autenticação, APIs, serviços, comandos, migrations e testes. MySQL é a conexão comum às interfaces. |
| `shared/forms/` | Lógica neutra de mensagens, máscaras, regras e integração dos formulários. |
| `scripts/bootstrap/` | Executor Node/Docker: validação central, descoberta da infraestrutura, arquivos derivados, instalação, compilação e verificações HTTP. |
| Nginx — infraestrutura externa | Seleção por host, HTTPS, arquivos estáticos PWA/admin, proxy Nuxt e encaminhamento das rotas técnicas ao PHP-FPM. |
| Docker/Compose — infraestrutura externa | Rede e serviços existentes de Nginx, PHP-FPM e MySQL; Nodes de desenvolvimento/build e serviço SSR. Dependências em volumes exclusivos. |

A escolha da interface depende do endereço, nunca do tamanho da tela. As fronteiras visuais e de componentes são definidas uma única vez no [design system](02-design-system.md#fronteiras).

### Rotas HTTP do Laravel

`backend/bootstrap/app.php` registra os arquivos e pipelines abaixo. A organização em arquivos não concede autorização nem cria domínio ou interface automaticamente; evitar caminhos duplicados.

| Arquivo | Responsabilidade e pipeline |
| --- | --- |
| `backend/routes/pwa.php` | Endpoints de cliente usados pela PWA e pelo website, em `/api/v1/auth/*`; grupo web com `ClientAuthContext`, sessão e `ClientCsrf`. A inspeção/saída da conta exige `ClientSession`. |
| `backend/routes/admin.php` | `/api/v1/admin/auth/*`; `AdminContext` → EncryptCookies → AddQueuedCookiesToResponse → `AdminStartSession` → `AdminCsrf` → bindings. Endpoints protegidos exigem `AdminSession`. |
| `backend/routes/website.php` | Leitura pública demonstrativa com `WebsitePublicContext`, registrada fora do grupo web e sem sessão. APIs privadas futuras devem declarar o contexto completo de cliente ou admin. |

As páginas Nuxt são atendidas pelo Nuxt Router. `/status`, `/api/v1/status` e `/up` são registrados pelo bootstrap Laravel; diagnósticos não dependem de sessão. `HealthCheck` faz consulta MySQL real e alimenta HTML/JSON; `/up` verifica a aplicação sem consultar o banco. Contratos em [05-api.md](05-api.md).

## Formulários compartilhados

Mensagens, máscaras e regras ficam em `shared/forms/`. Os adaptadores locais fornecem IMask/JustValidate das próprias dependências, sem resolver pacotes pelo `node_modules` de outra aplicação. O bind somente leitura em `/shared`, ao lado de `/app`, preserva `../shared`; os Vites e o Nuxt usam alias `@shared`.

Os hashes das três interfaces incluem essas fontes para que alterações participem da publicação. Desmontagem cancela inicializações pendentes e descarta máscaras, validadores e listeners. No website, imports de bibliotecas DOM e vinculação aos campos ocorrem após `onMounted`; SSR entrega a marcação sem executar essas APIs. Apresentação e acessibilidade seguem o design system.

## Autenticação dos clientes

PWA e website usam a mesma conta e sessão; admin usa identidade independente. Nesta seção, `<base>` é `PROJECT_SLUG` com hífens convertidos em sublinhados. O bootstrap gera `SESSION_COOKIE=<base>_session` como nome-base; os contextos aplicam os nomes efetivos da tabela.

| Contrato | PWA | Website | Admin |
| --- | --- | --- | --- |
| Modelo / tabela | `User` / `users` | Mesmo cliente da PWA | `Administrator` / `administrators` |
| Guard / provider | `web` / `users` | `web` / `users` | `admin` / `administrators` |
| Cookie de sessão | `<base>_session_client` | Mesmo cookie da PWA | `<base>_session_admin` |
| Escopo do cookie | `CLIENT_SESSION_DOMAIN` | Mesmo escopo da PWA | Host-only, sem domínio pai |
| Contexto / inspeção | `ClientAuthContext` / `ClientSession` | Mesmo pipeline da PWA | `AdminContext` / `AdminSession` |
| Host autorizado | Host de `APP_URL` | Host de `WEBSITE_URL` | Host de `ADMIN_URL` |
| Origens autorizadas | `SANCTUM_STATEFUL_DOMAINS` gerado | Mesma lista de cliente | `ADMIN_STATEFUL_DOMAINS` gerado |
| CSRF | `XSRF-CLIENT-TOKEN` | Mesmo token da sessão de cliente | `XSRF-ADMIN-TOKEN` independente |
| Broker de recuperação | `clients` | Mesmo broker da PWA | `administrators` |
| Tokens de recuperação | `client_password_reset_tokens` | Mesma tabela da PWA | `admin_password_reset_tokens` |
| Store da sessão | Laravel, driver `file` por padrão | Mesmo store de cliente | Manager/store dedicados; arquivos em `storage/framework/sessions/admin` ou tabela `admin_sessions` com driver database |

Os cookies de sessão são HTTP-only; cookies CSRF são legíveis pelo cliente e enviados no header `X-XSRF-TOKEN`. As duas áreas não aceitam tokens CSRF intercambiáveis. Em produção, as origens são HTTPS e os cookies seguros.

### Domínios e contextos locais

O bootstrap mantém o **`SESSION_DOMAIN` geral do Laravel em `null`**; não ampliá-lo para compartilhar a sessão administrativa. O admin força escopo host-only. O compartilhamento entre clientes usa a variável própria **`CLIENT_SESSION_DOMAIN`**, aplicada por `ClientAuthContext` durante a requisição e restaurada ao terminar.

Quando vazia, essa variável deriva o ancestral comum dos hosts de cliente, validado com Public Suffix List via tldts. Rejeitar sufixo público, `localhost` genérico e domínios não relacionados. Todos os subdomínios do escopo devem ser controlados pelo produto: o navegador pode enviar o cookie de cliente ao host administrativo, mas o admin não o usa como autenticação.

Em Vite/Nuxt dev/prévia/ADB via `localhost` ou `127.0.0.1`, o contexto usa cookie host-only e confere Origin/Referer contra as portas aprovadas. Esses endereços e os domínios nomeados são contextos distintos; validar compartilhamento entre hosts usando Nginx nas duas interfaces.

### Fluxo e proteção

`ClientAuthContext` roda antes de cookies/sessão/CSRF nos pontos de entrada de cliente, incluindo `/sanctum/csrf-cookie`. Confere hosts e origens conforme a tabela; produção rejeita Origin HTTP. Ausência de Origin não dispensa sessão ou CSRF.

Cadastro é público, com acesso imediato e sem confirmação de e-mail. `ClientCredentials` valida campos explícitos; senha usa o cast hashed. Login/cadastro regeneram sessão e CSRF. `ClientSession` exige usuário web real e `auth_version` atual; Bearer isolado não autentica. Respostas privadas usam no-store e erros controlados.

As regras do frontend não substituem validação/autorização Laravel. Login/logout são serializados nas três interfaces; respostas antigas não restauram identidade durante essas operações. Logout destrói a sessão compartilhada e limpa a identidade em memória. Framework7 verifica a sessão ao navegar para páginas protegidas; APIs mantêm sua própria proteção. Senhas não entram em rascunhos/sessionStorage.

## Autenticação administrativa

`admin:create` solicita senha oculta e confirmação, cria o administrador único ID 1 e recusa sobrescrever uma conta existente. Não há cadastro público. IDs ou e-mails coincidentes com clientes não concedem privilégios.

`AdminStartSession` prepara o store administrativo descrito na tabela, recria a resolução dos guards e restaura configuração/bindings ao terminar a requisição. Host administrativo rejeita acesso à autenticação e ao CSRF de cliente. Login rotaciona sessão/CSRF; logout invalida somente a sessão administrativa.

`admin/src/App.vue` monta a Dashboard somente após inspeção no servidor. Novas APIs administrativas integram o pipeline e o middleware de sessão existentes; proteger a tela não substitui a autorização do endpoint.

## Recuperação e e-mail

`PasswordRecoveryController` usa PasswordBroker Laravel conforme o mapeamento da tabela. As tabelas efetivas são distintas de `password_reset_tokens` legado; a recuperação de clientes usa provider dedicado `client_recovery` e mantém o mesmo modelo de cliente.

`AccountPasswordReset` escolhe a origem configurada pela interface que solicitou o link: **`APP_URL` para PWA, `WEBSITE_URL` para website e `ADMIN_URL` para admin**. Nunca construir o destino a partir do Host/Origin recebido. Os dados ficam no fragmento `#`, não enviado a Nginx/service worker; o navegador consome/remove o fragmento e mantém o token somente em memória. Não registrar link/token em telemetria/logs, campo oculto persistente, armazenamento ou rascunho. Reload exige reabrir o link do e-mail.

O link expira em 60 minutos, é de uso único e novo pedido para a mesma conta respeita 60 segundos. Reset não cria sessão; altera senha/hash, remember_token e `auth_version` somente da conta alvo. As APIs rejeitam suas sessões antigas; a outra área permanece independente. Solicitação usa mensagem genérica, que não comprova envio ou entrega.

A seleção central `MAIL_PROVIDER` configura SMTP ou Brevo API no Laravel; instalação sem esse campo mantém SMTP. `MailServiceProvider` registra `BrevoTransport` de forma preguiçosa, com bridge oficial Symfony. A API usa destino fixo `https://api.brevo.com/v3/smtp/email`, TLS validado, timeout/inatividade e duração máxima de 20 segundos, sem redirects, retries ou fallback para outro provedor. Falhas viram `mail-transport-unavailable`, sem corpo/debug do provedor ou exceção encadeada. Não registrar mensagens, respostas, chave ou objetos de transporte.

A recuperação HTTP permite somente os mailers `smtp` e `brevo`, com `foundation.recovery_enabled` ativo. O broker/notificação usa o mailer padrão selecionado pelo bootstrap; transporte `array`, `log`, `failover` ou recuperação desabilitada não consulta contas nem envia links. Os brokers, tokens, prazos e destinos continuam iguais ao trocar o provedor. O próprio fluxo de recuperação valida o envio; não há formulário/endpoint administrativo de teste. SMTP continua síncrono, com timeout e TLS obrigatório. Testing deriva transporte array, recuperação desabilitada e credenciais de envio vazias; testes explícitos usam notificações/HTTP simulados. Expiração dos tokens é conferida pelo broker, sem worker adicional.

## Integração HTTP e configuração SSR

O website usa `app/App.vue` como entrada, reconhecida nativamente pelo Nuxt 4.6.4; `app/layouts/Default.vue` é registrado como layout `default`. Cada página em `app/pages/` declara `name` e `path` em `definePageMeta`, preservando os nomes de rota e os caminhos públicos independentemente do nome do arquivo. Por exemplo, `Index.vue` atende `/` e `EsqueciSenha.vue` atende `/esqueci-senha`. Futuras páginas dinâmicas também podem declarar parâmetros no `path`, sem depender de colchetes no nome do arquivo. Imports explícitos do roteador Framework7 mantêm as URLs da PWA. Convenção de nomes: [RULES.md](../../RULES.md#nomes-dos-arquivos-vue).

Nginx serve os `dist` de PWA/admin e encaminha `/` do website ao serviço `<slug>-website-node:3000`. Rotas técnicas seguem para o mesmo PHP-FPM. Resolver Docker dinâmico permite carregar o Nginx antes de o SSR estar ativo. Admin e website não oferecem manifest/service worker.

O bootstrap gera configuração pública por whitelist: identidade, localidade, URLs e buildId. `website/.foundation.server.json` contém somente alvo/Host do backend, URL do website, porta dev e nome do cookie, incorporados no runtimeConfig privado. Central, credenciais, APP_KEY e diretórios do backend não são disponibilizados ao Nuxt/navegador; os arquivos derivados não entram no Git/pacote.

Em produção, o alvo fixo do backend é a origem `WEBSITE_PRODUCTION_URL` via HTTPS, com validação TLS e sem seguir redirects. Em local, usa `NGINX_INTERNAL_URL` e Host configurado. Isso evita o redirecionamento do listener HTTP em produção. Node precisa resolver/alcançar a origem HTTPS; parâmetros da requisição do usuário nunca escolhem o destino. Modo/alvo e configuração relevante participam do hash do build.

### Inspeção de sessão no Nuxt

Estado de usuário usa `useState`/`useNuxtApp` por requisição, nunca singleton no servidor. Middleware verifica `/conta` antes de renderizar HTML privado. `GET /_session` encaminha exclusivamente o cookie de cliente a `GET /api/v1/auth/me`, em destino/Host fixos, com timeout e sem cache.

O transporte Node preserva Host do virtual host; não depender do override de Host do Fetch. A resposta expõe somente id/name/email, sem cookies ou cabeçalhos administrativos. `401` direciona ao login; falha de transporte/contrato retorna `503`. Nenhuma mutação é repetida automaticamente. O proxy de desenvolvimento encaminha somente os endpoints de cliente; produção usa o roteamento Nginx.

## Conteúdo público dinâmico

`WebsiteContent` lê somente id=1 de `website_demo_content`, selecionando title/body/updated_at. O comando `website:content` valida título de 1–160 caracteres e corpo de 1–2000, faz upsert e atualiza updated_at; `--clear` remove somente esse registro. Não compila nem reinicia serviços.

`GET /api/v1/website/content` usa o contexto público registrado na organização de rotas: host do website e Origin, se presente, são conferidos; nenhuma identidade ou cookie de sessão é lido/emitido. Falha MySQL retorna `503` controlado, nunca conteúdo vazio.

Nuxt `GET /_content` consulta esse endpoint em alvo fixo, sem encaminhar Cookie, Authorization ou Set-Cookie. Valida envelope, tipos, limites e timestamp e elimina propriedades extras. HTTP inválido, HTML, JSON malformado e timeout não entram na página como dados. O pipeline é anônimo; endpoints privados não podem reutilizá-lo.

`DynamicContent.vue` usa `useFetch` SSR com no-store, credentials omit, retry zero, timeout e transformação por whitelist. `getCachedData` reaproveita somente o payload na hidratação; navegações e atualizações consultam novamente. Sem prerender, cache Nitro, memoização global ou cache HTTP nesse fluxo. `/_session` e `/conta` mantêm proteção/no-store.

SSR lê o estado atual a cada requisição; uma aba aberta consulta por botão, navegação ou retorno do foco/conexão. Dados mudam sem build; mudanças no código/configuração compilada seguem a publicação. O bootstrap exige HTML/buildId esperado e resposta válida de `/_content` antes de anunciar sucesso.

## PWA e publicação

Fonte única `pwa/src/sw.js`, Workbox injectManifest e registro `virtual:pwa-register` em modo prompt, desativado no Vite dev. Precache somente público; API/sessão/CSRF/status nunca recebem cache ou fallback HTML. Shell offline para rotas conhecidas; outras navegações públicas recebem offline.html. Cache isolado por origem/escopo.

`pwa/src/pwa/manager.js` controla instalação, conexão e atualização. Confere o worker após registrar, ao recuperar foco/visibilidade/conexão e pelo botão manual. O intervalo é de 5 minutos, somente com a página visível e online; verificações simultâneas ou durante instalação do worker são ignoradas. Não há entrega instantânea pelo servidor nem verificação com o aplicativo fechado; temporizadores dependem da execução pelo navegador.

Quando o worker termina de instalar a nova versão, `PwaUpdateNotice.vue`, montado em `App.vue`, oferece um aviso global não modal com Atualizar agora e Depois, sem fechamento por tempo. Atualizar agora é a confirmação única e solicita ativação/reload. Depois oculta apenas o aviso nesta aba, mantendo a versão pendente; verificações periódicas não o reabrem. Voltar ao aplicativo, recuperar conexão ou usar Ver atualização na Hello reapresenta o aviso. Nada é persistido para adiar a atualização.

Novos formulários integram `draftGuard`: aba alterada não recarrega por ativação externa. A ação explícita salva campos conhecidos da Hello em sessionStorage por projeto/aba por até 24h; falha de armazenamento ou formulário de acesso/recuperação pendente mantém a aba e informa o bloqueio. Nenhuma senha/token é salva. Abas sem alterações podem recarregar quando outra aba ativa o novo worker.

PWA usa staging validado por `check-pwa.mjs`; publicação coloca assets antes do HTML/worker e conserva assets anteriores. Admin também valida staging antes de publicar. Falha de compilação não substitui entradas; falha de I/O exige correção/reexecução.

Nuxt `node-server` cria releases em `.releases/` e publica o ponteiro somente após sucesso; runtime fixa a release ao iniciar. O bootstrap verifica o build pelo Nginx e inicia/recria somente o website quando necessário, com espera limitada, `--no-deps` e sem build de imagens. Preserva projeto/arquivos Compose e resolve binds no host via override de volumes por stdin, sem outro Compose persistente.

## Bootstrap e dados

Valores são preenchidos somente em `.env.foundation`. Executor `my-framework-bootstrap:0.1.0` descobre e valida a infraestrutura existente, gera configurações/atalhos e `.foundation-installation.md` ignorado; README/manual versionados permanecem inalterados. Integração Compose/Nginx é aplicada manualmente.

Instala pelos lockfiles quando necessário, preserva chaves/dados/volumes e exige `--force` para migrations em produção. `app:sync` limita-se a optimize:clear e migrations, propagando falhas; não instala dependências, compila ou regenera chaves. `TestingDatabaseGuard` confere ambiente/banco exclusivo antes de operações destrutivas nos testes. Código zero exige verificações de backend, builds e HTTP das três interfaces.

## Limites desta etapa

- Catálogo, checkout, compras, assinaturas, editor e integrações comerciais pertencem ao produto; a base contém somente exemplos públicos/demonstrativos.
- A migration de conteúdo cria tabela vazia, sem seeder. O comando altera somente o exemplo; não há escrita HTTP pública nem alteração de contas por esse fluxo. Bootstrap não executa fresh/reset/seeders.
- Offline cobre a interface PWA e o rascunho temporário conhecido; não implementa persistência/sincronização de registros. Admin e website não têm cache offline privado.
- Atualização entre domínios acontece na próxima inspeção/navegação/foco, sem canal de sincronização em tempo real.
- Rollback automático e limpeza de releases Nuxt não estão implementados. Retenção/limpeza de assets antigos e recuperação são decisões do plano de publicação do produto.
- A única ativação automática de infraestrutura é o serviço website já declarado e validado. PHP-FPM, Nginx, MySQL e outros serviços não são reiniciados pelo bootstrap.
