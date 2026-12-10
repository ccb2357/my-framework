# My Framework

Base reutilizável para criar **websites, aplicativos PWA e painéis administrativos** em um único projeto, com interfaces independentes. Combina **Nuxt, Framework7 Vue e shadcn-vue**, com **Laravel e MySQL** no backend, configuração centralizada e instalação automatizada via Docker.

**PWA**

[![Vue 3](https://img.shields.io/badge/Vue-3-4FC08D?style=for-the-badge&logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![Framework7 9](https://img.shields.io/badge/Framework7-9-EF2D5E?style=for-the-badge&logo=framework7&logoColor=white)](https://framework7.io/vue/)
[![Vite 8](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Node.js 22](https://img.shields.io/badge/Node.js-22-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://docs.docker.com/)

**Website**

[![Nuxt 4](https://img.shields.io/badge/Nuxt-4-00DC82?style=for-the-badge&logo=nuxt&logoColor=white)](https://nuxt.com/)
[![Vue 3](https://img.shields.io/badge/Vue-3-4FC08D?style=for-the-badge&logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![shadcn-vue](https://img.shields.io/badge/shadcn--vue-111111?style=for-the-badge)](https://www.shadcn-vue.com/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Node.js 22](https://img.shields.io/badge/Node.js-22-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://docs.docker.com/)

**Admin**

[![Vue 3](https://img.shields.io/badge/Vue-3-4FC08D?style=for-the-badge&logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![shadcn-vue](https://img.shields.io/badge/shadcn--vue-111111?style=for-the-badge)](https://www.shadcn-vue.com/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite 8](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Node.js 22](https://img.shields.io/badge/Node.js-22-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://docs.docker.com/)

**Backend**

[![Laravel 12](https://img.shields.io/badge/Laravel-12-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)](https://laravel.com/docs/12.x)
[![PHP 8.2+](https://img.shields.io/badge/PHP-8.2%2B-777BB4?style=for-the-badge&logo=php&logoColor=white)](https://www.php.net/)
[![MySQL 8](https://img.shields.io/badge/MySQL-8-4479A1?style=for-the-badge&logo=mysql&logoColor=white)](https://dev.mysql.com/doc/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://docs.docker.com/)

**[Instalação e operação](instalacao-my-framework.md)** · **[Especificação técnica](docs/sdd/00-visao.md)** · **[Regras de desenvolvimento](RULES.md)**

## Recursos

- **Atualizações da PWA:** verifica ao abrir/retomar/conectar e a cada 5 minutos enquanto visível e online. Aviso global com **Atualizar agora** e **Depois**, sem modal adicional e com proteção dos formulários.

- **Website independente:** Nuxt SSR em `website/`, Tailwind/shadcn-vue e Lucide próprios; serviço Node permanente, sem PWA. Hello pública, formulários, cadastro/login/logout, recuperação e Minha conta; sem regras de loja.
- **Conteúdo dinâmico:** exemplo público Laravel/MySQL renderizado em SSR, atualizado na consulta seguinte sem build, com estados de carregamento/erro e sem cache de sessão.
- **Admin independente:** Vue/shadcn-vue/Tailwind em `admin/`, subdomínio e build próprios; sem misturar componentes ou estilos com a PWA.

- **Bootstrap Docker:** verifica infraestrutura, configura ambientes, instala pelos lockfiles, prepara bancos, aplica migrations, publica os builds PWA/admin e compila/ativa o website automaticamente.
- **Configuração única:** `.env.foundation` define identidade, ambiente, infraestrutura, bancos, sessão e PWA. Arquivos internos são gerados automaticamente.
- **Interface nativa:** Vue/Framework7, grid responsivo, Nunito local, ícones, máscaras, validação e design system compartilhado.
- **Hello demonstrativa:** componentes oficiais, FAB com três ações, quatro transições, formulário e status real de backend/banco.
- **PWA:** manifest, instalação em navegadores compatíveis, shell offline e atualização confirmada, preservando campos e abas em uso.
- **API e testes:** Laravel/Sanctum, sessão/CSRF, diagnósticos HTTP/JSON, isolamento do banco testing e testes automatizados.

Clientes têm cadastro público, login/logout e área protegida no website e na PWA, com acesso imediato, sem confirmação de e-mail. O admin tem login/logout independentes, conta criada por comando e Dashboard protegida. Ambos recuperam a senha por e-mail, com SMTP ou Brevo API centralizados e tokens separados. Regras de negócio pertencem ao aplicativo derivado. Offline cobre a interface estática; não implementa edição/sincronização de registros. O formulário Hello não grava dados.

## Stack

| Área | Tecnologias |
| --- | --- |
| Interface | Vue 3.5.45 · Framework7/framework7-vue 9.2.0 · JavaScript/SFC/Composition API |
| Estilos e ícones | CSS/grid Framework7 · tokens próprios · Nunito local · Framework7 Icons 5.0.5 · Lucide 1.72.0 |
| Formulários compartilhados | IMask 7.6.1 · JustValidate 4.3.0 nas três interfaces; mensagens/máscaras/regras em `shared/forms/`; validação também obrigatória no backend |
| Build e PWA | Vite 8.3.4 · plugin-vue 6.0.11 · vite-plugin-pwa 2.0.0 · Workbox 7.4.1/injectManifest |
| Website | Node 22 Debian · Nuxt 4.6.4 · Vue 3.5.45 · Tailwind 4.3.5 · shadcn-vue/JavaScript · Lucide 1.72.0 · SSR/Nitro |
| Administrativo | Vue 3.5.45 · shadcn-vue/JavaScript · Reka UI 2.11.0 · Tailwind 4.3.5 · Lucide 1.72.0 · Vite 8.3.4 |
| Backend | PHP 8.2 · Laravel 12.70.0 · Sanctum 4.4.0 · Composer 2 |
| Infraestrutura | Docker/Compose · Node 22.13+ na linha 22 · Nginx · PHP-FPM · MySQL 8 · HTTPS/Certbot conforme infraestrutura |
| Qualidade | PHPUnit/Pint · Vitest 5.1.0 · Playwright 1.65.1 · ESLint 10.15.0/Vue · Stylelint 16.26.1 |

Manifests, lockfiles e [foundation.json](foundation.json) identificam as versões efetivas. Conferir engines, exports e peerDependencies antes de atualizar. Dependências npm diretas exatas, lockfiles no Git e instalação com `npm ci`; atualizações são deliberadas e testadas. `.npmrc` mantém `save-exact=true`. Node permanece na linha 22; o website exige 22.22.3 ou superior. Branch principal: `master`. Não acrescentar React ou TypeScript. Framework7 e seu roteador pertencem à PWA; shadcn-vue/Tailwind pertencem ao admin e ao website, com estilos e componentes independentes.

## Começar um projeto

**Pré-requisitos:** Docker/Compose e infraestrutura compartilhada com Nginx, PHP-FPM/Composer e MySQL. Node/npm, PHP e Composer executam em contêineres; não precisam ser instalados no Windows.

1. Clone a base na pasta do novo aplicativo, com repositório e histórico próprios.
2. Copie `.env.foundation.example` para `.env.foundation` e preencha a configuração do ambiente. `PROJECT_SLUG` deve coincidir com o nome da pasta.
3. Siga o [manual de instalação](instalacao-my-framework.md): construa o executor, prepare os trechos Compose/Nginx e aplique as alterações manualmente.
4. Execute o bootstrap. Corrija qualquer pendência indicada e repita até concluir; então confira os endereços do aplicativo e os testes aplicáveis.

Cada aplicação recebe código pronto; não recrie Laravel/Vite. Preserve os arquivos privados, dados, volumes, chaves e personalizações nas atualizações.

Os exemplos Compose usam binds relativos, com `infra` e projeto lado a lado, para funcionar no Windows e Linux. PWA, admin e website mantêm volumes `node_modules` próprios e compartilham somente o bind `/shared` em leitura. O executor também usa `source=..`: execute o comando dentro de `infra` no Windows ou Linux, acrescentando `--force` em produção. Caminhos e comandos completos estão no manual.

### Configuração central

| Grupo | Campos principais |
| --- | --- |
| Identidade e ambiente | PROJECT_SLUG, PROJECT_NAME, APP_ENV, PWA_LOCAL_DOMAIN, PWA_PRODUCTION_URL, ADMIN_LOCAL_DOMAIN, ADMIN_PRODUCTION_URL, WEBSITE_LOCAL_DOMAIN, WEBSITE_PRODUCTION_URL |
| Infraestrutura | INFRA_COMPOSE_PATH, CONTAINER_PROJECTS_ROOT, DOCKER_NETWORK, PHP_SERVICE, NGINX_SERVICE, NGINX_INTERNAL_URL |
| Acesso e dados | PWA_DEV_PORT, PWA_PREVIEW_PORT, ADMIN_DEV_PORT, ADMIN_PREVIEW_PORT, WEBSITE_DEV_PORT, DB_HOST/PORT/DATABASE/TEST_DATABASE/USERNAME/PASSWORD |
| Regionalização e sessão | APP_LOCALE, APP_TIMEZONE, DISPLAY_TIMEZONE, SESSION_LIFETIME, CLIENT_SESSION_DOMAIN |
| PWA | PWA_SHORT_NAME/DESCRIPTION/THEME_COLOR/BACKGROUND_COLOR |

O bootstrap deriva os `.env` Laravel/testing e configurações públicas próprias de `pwa/`, `admin/` e `website/`; não criar `.env` na PWA nem repetir valores nos derivados. Somente campos públicos permitidos chegam ao navegador. APP_KEY válida é preservada.

Serviço Node, volumes, bancos, cookie e manifest têm identidade própria por projeto. Portas do host devem estar livres e não podem conflitar entre aplicativos. Credenciais são da conta MySQL existente; o bootstrap não cria usuários, senhas ou grants.

## Desenvolvimento e operação

| Modo | Uso |
| --- | --- |
| Desenvolvimento | `pwa/vite.cmd dev`: Vite/HMR via Docker, na PWA_DEV_PORT do host → 5173 interno. Worker desativado; sem instalação da PWA. |
| Build | `pwa/vite.cmd build`: publica `pwa/dist` após validar artefatos; não instala npm automaticamente. |
| Prévia | Build na PWA_PREVIEW_PORT do host → 4173 interno; instalação/offline em localhost, inclusive Android por USB/ADB. |
| Produção | Nginx serve dist e encaminha API/Laravel ao PHP-FPM, na mesma origem HTTPS. PWA/admin usam Node para build; website mantém servidor Nuxt/Nitro atrás do Nginx. |
| Admin | `admin/vite.cmd dev` ou `build`: serviço e dist próprios; subdomínio administrativo, sem PWA. |
| Website | `website/nuxt.cmd dev` ou `build`; runtime SSR no serviço `<slug>-website-node`, porta interna 3000. O bootstrap ativa a versão compilada quando necessário. |
| Backend | `app:sync`: limpa caches e aplica migrations pendentes, com propagação de falhas; --force obrigatório em produção. |

Comandos completos de CMD/Linux, integração Docker, Android/ADB e testes ficam no [manual](instalacao-my-framework.md). Frontend e API usam proxy técnico no Vite/prévia; Nginx encaminha `/api`, `/sanctum`, `/up` e `/status` ao Laravel, sem responder HTML da SPA para essas rotas.

### Diagnósticos

| Endereço | Finalidade |
| --- | --- |
| `/` | Hello/PWA |
| `/status` | Diagnóstico HTML de backend e MySQL |
| `/api/v1/status` | Mesmo diagnóstico em JSON |
| `/up` | Saúde Laravel; não comprova banco |

Status faz consulta real, sem cache: HTTP 200 saudável ou 503 indisponível. Falha/offline não mantém um OK antigo. [Contrato da API](docs/sdd/05-api.md).

### Contrato do bootstrap

O website SSR usa a própria origem HTTPS para consultar o backend em produção; no ambiente local, usa o endereço interno do Nginx.

Em produção, `NGINX_CERT_NAME` no central permite usar um certificado cobrindo as interfaces habilitadas; vazio mantém caminhos por host. Os blocos gerados devem ser aplicados manualmente no Nginx.

Executor temporário `my-framework-bootstrap:0.1.0`, construído de `scripts/bootstrap/Dockerfile` e executado com docker run --rm. Acessa o Engine existente, com dependências próprias; sem Docker-in-Docker, outro Compose, serviço de bootstrap ou atalhos no host.

Descobre serviços por labels/mounts reais, preserva a identidade Compose e mapeia caminhos host↔contêiner. Verifica recursos e portas efetivos; gera `.foundation-installation.md` ignorado pelo Git com os trechos e resumo do ambiente, sem editar README/manual versionados nem a infraestrutura compartilhada; inicia/recria exclusivamente o website quando o build esperado ainda não estiver acessível. Código **0**: componentes habilitados/build/HTTP verificados; **1**: erro; **2**: integração manual pendente.

Dependências PHP e Node ficam em volumes exclusivos; vendor real é conferido antes do Composer para reduzir lentidão no Windows. Reexecução preserva chaves, dados e dependências inalteradas. Lock bloqueia concorrência; `.foundation-state.json` registra estado sem segredos. Mudança de slug/pasta/bancos/volumes inicializados exige migração explícita. [Contrato do ambiente](docs/sdd/04-ambiente.md).

## PWA

Um único worker em `pwa/src/sw.js` atende precache, offline e atualização confirmada. Novos formulários integram `draftGuard`; API, sessão, CSRF e diagnóstico nunca entram no cache público. Assets antigos são preservados para abas abertas.

## Estrutura

| Caminho | Responsabilidade |
| --- | --- |
| `scripts/bootstrap/` | Executor, validação, descoberta Docker, templates e verificações PHP/HTTP |
| `pwa/src/main.js`, `App.vue`, `routes.js` | Inicialização Vue/Framework7 e navegação |
| `pwa/src/pages/`, `components/` | Telas e composições reutilizáveis; Hello em `pages/hello.vue` |
| `pwa/src/services/`, `forms/` | HTTP/CSRF, máscaras, conversões e validação |
| `pwa/src/css/`, `public/` | Tokens/estilos, fonte local, ícones e estáticos |
| `pwa/src/sw.js`, `dist/` | Fonte do worker e saída gerada do build |
| `admin/src/`, `components.json` | Hello Dashboard e componentes shadcn-vue/JavaScript; Tailwind e build próprios, sem PWA |
| `website/app/`, `scripts/` | Páginas/layout Nuxt, componentes shadcn próprios e build SSR em releases preservadas |
| `shared/forms/` | Mensagens pt-BR, máscaras, regras e integração comum, sem CSS/framework visual |
| `backend/` | Laravel, APIs, sessão, modelos, migrations e serviços |
| `backend/routes/` | `pwa.php`: autenticação de clientes compartilhada pela PWA e pelo website · `admin.php`: autenticação administrativa independente · `website.php`: endpoints públicos do website, atualmente conteúdo demonstrativo |
| `docs/sdd/`, `docs/telas/` | Contratos técnicos e referências visuais aprovadas |
| `AGENTS.md`, `RULES.md`, `MEMORY.md` | Orientação, regras obrigatórias e registros específicos do projeto |

O website não reutiliza componentes/CSS do admin ou da PWA. As três interfaces reutilizam somente a lógica de `shared/forms/`, com dependências próprias. Website e PWA compartilham a sessão de cliente nos domínios configurados; o admin continua isolado.

## Seleção dos componentes

Os quatro campos `PWA_ENABLED`, `ADMIN_ENABLED`, `WEBSITE_ENABLED` e `BACKEND_ENABLED` aceitam somente `true` ou `false`. Cada campo ausente equivale a `true`, preservando instalações existentes. O exemplo mantém a fundação completa habilitada.

Para uma PWA independente, como um jogo com dados locais:

```env
PWA_ENABLED=true
ADMIN_ENABLED=false
WEBSITE_ENABLED=false
BACKEND_ENABLED=false
```

Laravel e MySQL são habilitados juntos por `BACKEND_ENABLED`; o admin exige backend. Ao menos uma interface deve estar habilitada. PWA e website podem operar com ou sem backend. Sem PWA, uma interface publicada em produção precisa de sua própria URL explícita.

A seleção controla validação, descoberta da infraestrutura, geração de arquivos/Compose/Nginx, portas, dependências, migrations, builds, ativação e verificações HTTP. Somente hosts habilitados exigem DNS/HTTPS. Desabilitar preserva arquivos, configurações privadas, builds, bancos, volumes e contêineres existentes; não os apaga, não os para e não remove blocos Nginx automaticamente. Remoção de recursos antigos é uma decisão manual.

Sem backend, a PWA publica arquivos estáticos com manifest/service worker e não oferece login, recuperação ou diagnóstico Laravel. O website mantém SSR/Formulário demonstrativo, sem conta/conteúdo dinâmico do Laravel. Dados locais de negócio pertencem ao produto. Com backend ativo, o comportamento das autenticações permanece o mesmo nas interfaces habilitadas.

## Envio de e-mail

No `.env.foundation`, mantenha somente o bloco **SMTP (Gmail ou outro)** ou **Brevo**. O outro não precisa existir. Preencha os dados, repita o bootstrap e teste em **Esqueci minha senha**. Exemplos no [manual](instalacao-my-framework.md#recuperação-de-senha-por-e-mail).

## Convenções de desenvolvimento

- Consultar [AGENTS.md](AGENTS.md), [RULES.md](RULES.md) e o SDD pertinente antes de alterar. Ao menor sinal de dúvida, consultar a documentação oficial e o código da versão fixada.
- Na PWA, usar controles Framework7 Vue; API Core quando necessária, integrada ao ciclo Vue/F7. Criar composições por uso real, com props/eventos/slots, sem biblioteca antecipada. Componentes em PascalCase; `hello.vue` mantém seu nome.
- Toda tela segue [o design system](docs/sdd/02-design-system.md). Na PWA: CSS/grid Framework7, Nunito local, tokens/estilos compartilhados e ícones oficiais/Lucide. Importar CSS pelos exports do pacote (`framework7/css/bundle`), sem copiar para public. Não alterar DOM gerenciado pelo Vue quando bindings resolvem.
- Novas telas: consultar referências → propor/aprovar layout → implementar → atualizar o SDD. Aprovação de tela não autoriza mudança visual global. Referências reais/versionadas ficam em docs/telas; não inventar aprovação ou depender de links privados de conversa.
- Navegação nativa, avanço/retorno e redução de movimento preservados. Hello demonstra accordion, autocomplete, botões, calendar em sheet, checkbox, dialog, FAB, 20 Lucide, notification, sheet, Smart Select, toast e cover-v/dive/fade/parallax.
- Compartilhar máscaras/validadores; sincronizar Vue e destruir instâncias/listeners. Manter rótulos/erros associados, teclado, foco, estados loading/disabled e mensagens. **Inputs/selects/textareas sem outline retangular**; botões/links mantêm foco visível. Avaliar acessibilidade/WCAG 2.2 AA em navegador real.
- HTTP centralizado, datas civis YYYY-MM-DD e instantes ISO 8601 com fuso. Definir contratos/paginação antes de endpoints de negócio; não repetir gravações automaticamente após expiração da sessão. Autorização e validação Laravel permanecem obrigatórias.
- Testes proporcionais ao risco: regras/contratos/jornadas próprias, sem reproduzir internals de bibliotecas. Nunca executar testes destrutivos em produção ou no banco principal; TestingDatabaseGuard exige banco testing isolado.
- Antes de analisar infraestrutura, pedir Compose, Dockerfile PHP, Nginx e php.ini atuais necessários, com segredos removidos. Não arquivar cópias da infra nem usar configuração histórica como prova. Preservar outros sites/volumes; não subir toda a pilha nem executar down -v.
- Atualizar o documento responsável quando seu contrato mudar. MEMORY.md registra somente o estado relevante: decisões relevantes, evidências, pendências e próximo passo; sem histórico de conversa ou comandos duplicados.

## Documentação

| Documento | Conteúdo |
| --- | --- |
| [Instalação](instalacao-my-framework.md) | Configuração, Compose/Nginx, bootstrap, desenvolvimento, PWA/USB, testes e VPS |
| [00 — Visão](docs/sdd/00-visao.md) | Escopo da base e do produto |
| [01 — Telas](docs/sdd/01-telas.md) | Hello, navegação, estados e interação |
| [02 — Design system](docs/sdd/02-design-system.md) | Tokens, layout, componentes e acessibilidade |
| [03 — Arquitetura](docs/sdd/03-arquitetura.md) | Módulos, sessão, PWA e autenticação |
| [04 — Ambiente](docs/sdd/04-ambiente.md) | Configuração central, executor, infraestrutura e isolamento |
| [05 — API](docs/sdd/05-api.md) | Diagnósticos, sessão/CSRF, contratos e limites de acesso |
| [06 — Pedidos de componentes](docs/sdd/06-pedidos-componentes.md) | Lacunas oficiais e propostas de alternativa |

Manter os sete documentos SDD enxutos; contratos no SDD, procedimentos no manual, regras em RULES/AGENTS e andamento no MEMORY. Não criar documentos de passagem paralelos.

## Qualidade e validação

Testes unitários/HTTP e builds verificam as três interfaces e o bootstrap. A suíte Laravel separa integrações com MySQL testing; o guard de isolamento roda antes de qualquer preparação destrutiva. Resultados e limitações atuais ficam em [MEMORY.md](MEMORY.md).

A suíte inclui simulações de Engine/Compose e testes DOM. Playwright e referências visuais complementam a cobertura.

## Versões e publicação

Cada aplicativo tem versão/histórico próprios. Registrar versão e commit de origem da fundação; usar tags/versionamento semântico e notas de release para mudanças, requisitos, incompatibilidades e migração. A versão da fundação, a do produto e o hash de build são distintos.

Para incorporar atualizações, comparar a base de origem com a desejada, selecionar mudanças, resolver conflitos e validar personalizações; não sobrescrever o produto. Manter código, lockfiles, scripts e referências aprovadas juntos. Não distribuir configurações privadas, chaves, bancos, sessões, dependências ou estado de outro ambiente.

Produção usa `.env.foundation` próprio (`APP_ENV=production`, PWA_PRODUCTION_URL HTTPS), certificado real e bootstrap com --force para migrations; --force não autoriza alteração automática de infraestrutura ou operações destrutivas. Preservar APP_KEY/dados/volumes. Validar as jornadas; evidência local não homologa a VPS.

Antes de publicar: backup/restauração isolada de banco/arquivos/chaves, retenção/acesso e recuperação testados. Publicar assets antes do HTML/worker, manter clientes antigos compatíveis com API/banco e separar rollback de código de recuperação de dados. Não presumir migration reversa segura. Procedimentos concretos no [manual](instalacao-my-framework.md#vps).
