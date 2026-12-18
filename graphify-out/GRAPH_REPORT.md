# Graph Report - my-framework  (2026-12-18)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1363 nodes · 2499 edges · 108 communities (54 shown, 54 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 59 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `240c67a4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- contracts.test.mjs
- ClientCredentials
- ref_shared_forms
- composer.json
- Illuminate\Database\Schema\Blueprint
- hello.vue
- User
- ClientAccount.vue
- TestCase
- Recovery.vue
- pwa/package.json
- AdminAuthGuardsTest.php
- recovery.vue
- ref_vue
- content.test.mjs
- rules.js
- Illuminate\Http\Request
- admin/package.json
- website/package.json
- ref_cn
- PasswordRecoveryMySqlTest.php
- devDependencies
- admin/components.json
- bootstrap/app.php
- pwa/vite.config.js
- website/components.json
- Badge.vue
- pwa.test.mjs
- src/components/ui/button/index.js
- tests/auth.test.js
- access.vue
- contracts.test.js
- FoundationVerify.php
- build.mjs
- devDependencies
- admin/src/App.vue
- ClientCsrf
- UserFactory.php
- scripts
- pwa/index.js
- executor/package.json
- admin/vite.config.js
- Illuminate\Console\Command
- StatusController
- PasswordRecoveryMySqlTest
- Login.vue
- Illuminate\Support\Facades\Auth
- AppSyncTest
- ClientAuthGuardsTest
- routes.js
- createPwaManager
- ApiError
- dependencies
- dependencies
- scripts
- FoundationVerify
- WebsiteContent
- WebsiteContentTest
- nuxt.config.js
- ClientAuthForm.vue
- AdminAuthGuardsTest
- StatusTest
- dependencies
- AdminAuthMySqlTest
- ClientAuthMySqlTest
- PasswordRecoveryGuardsTest
- devDependencies
- scripts
- compilerOptions
- ref_vitest
- AdminStartSession.php
- WebsiteSessionTest
- LucideIcon.vue
- admin/eslint.config.js
- src/components/ui/input/Input.vue
- AppServiceProvider
- logging.php
- DatabaseSeeder.php
- artisan
- verify-pwa.php
- verify-website.php

## God Nodes (most connected - your core abstractions)
1. `TestCase` - 33 edges
2. `requireThat()` - 32 edges
3. `User` - 27 edges
4. `Administrator` - 23 edges
5. `docker()` - 20 edges
6. `jsonOutput()` - 16 edges
7. `PasswordRecoveryMySqlTest` - 14 edges
8. `FoundationError` - 13 edges
9. `AccountPasswordReset` - 13 edges
10. `generate()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `fixture()` --calls--> `createClientAuth()`  [EXTRACTED]
  pwa/tests/unit/client-auth.test.mjs → pwa/src/services/client-auth.js
- `StatusController` --inherits--> `Controller`  [EXTRACTED]
  backend/app/Http/Controllers/StatusController.php → backend/app/Http/Controllers/Controller.php
- `WebsiteContentTest` --inherits--> `TestCase`  [EXTRACTED]
  backend/tests/Feature/WebsiteContentTest.php → backend/tests/TestCase.php
- `AdminAuthGuardsTest` --inherits--> `TestCase`  [EXTRACTED]
  backend/tests/Feature/AdminAuthGuardsTest.php → backend/tests/TestCase.php
- `AdminAuthMySqlTest` --inherits--> `TestCase`  [EXTRACTED]
  backend/tests/Feature/AdminAuthMySqlTest.php → backend/tests/TestCase.php

## Import Cycles
- None detected.

## Communities (108 total, 54 thin omitted)

### Community 0 - "contracts.test.mjs"
Cohesion: 0.07
Nodes (81): save(), prepareBackend(), args(), contained(), { getDomain }, load(), nonempty(), { parse } (+73 more)

### Community 1 - "ClientCredentials"
Cohesion: 0.07
Nodes (9): AppSync, CreateAdministrator, FoundationVerify, WebsiteContentCommand, ClientAuthController, ClientCredentials, RecoveryCredentials, ClientValidation (+1 more)

### Community 2 - "ref_shared_forms"
Cohesion: 0.06
Nodes (30): checkPwa(), root, publishBuild(), copy(), root, blank(), cleanDraft(), draftStorage() (+22 more)

### Community 3 - "composer.json"
Cohesion: 0.08
Nodes (22): initDemoForm(), initAdminLogin(), initAuthForm(), initDemoForm(), setup(), fixture(), form, props (+14 more)

### Community 4 - "Illuminate\Database\Schema\Blueprint"
Cohesion: 0.05
Nodes (43): autoload, autoload-dev, psr-4, psr-4, config, allow-plugins, optimize-autoloader, platform (+35 more)

### Community 5 - "hello.vue"
Cohesion: 0.08
Nodes (17): {closure#1}(), {closure#2}(), {closure#3}(), {closure#1}(), {closure#2}(), {closure#1}(), {closure#2}(), {closure#3}() (+9 more)

### Community 6 - "User"
Cohesion: 0.08
Nodes (4): BrevoTransport, {closure#2}(), MailServiceProvider, MailTransportTest

### Community 7 - "ClientAccount.vue"
Cohesion: 0.07
Nodes (28): calendarParams, checked, cities, city, count, date, dialogResult, dirty (+20 more)

### Community 8 - "TestCase"
Cohesion: 0.07
Nodes (32): engines, node, class-variance-authority, cn, imask, jsdom, reka-ui, tailwindcss (+24 more)

### Community 9 - "Recovery.vue"
Cohesion: 0.12
Nodes (10): createProgress(), capture(), publicContentResource(), paths, backendFetch(), readClientSession(), readPublicContent(), config (+2 more)

### Community 10 - "pwa/package.json"
Cohesion: 0.11
Nodes (6): Controller, StatusController, WebsiteContentController, HealthCheck, WebsiteContent, WebsiteContentTest

### Community 11 - "AdminAuthGuardsTest.php"
Cohesion: 0.08
Nodes (14): busy, logout(), message, { state, auth }, failed, feedback, form, phoneValue (+6 more)

### Community 12 - "recovery.vue"
Cohesion: 0.14
Nodes (9): feedback, form, phoneValue, refresh(), state, form, props, state (+1 more)

### Community 14 - "content.test.mjs"
Cohesion: 0.13
Nodes (13): message, refresh(), state, statusClass, statusText, controller, form, props (+5 more)

### Community 15 - "rules.js"
Cohesion: 0.21
Nodes (13): bindContactForm(), mobileMaskOptions(), createRecovery(), submit(), recoveryForm(), accountEmailRules(), confirmationRules(), emailRules() (+5 more)

### Community 16 - "Illuminate\Http\Request"
Cohesion: 0.11
Nodes (18): engines, node, eslint, @eslint/js, eslint-plugin-vue, globals, imask, jsdom (+10 more)

### Community 17 - "admin/package.json"
Cohesion: 0.15
Nodes (7): props, props, props, props, props, props, props

### Community 18 - "website/package.json"
Cohesion: 0.11
Nodes (18): devDependencies, eslint, @eslint/js, eslint-plugin-vue, globals, jsdom, @playwright/test, stylelint (+10 more)

### Community 19 - "ref_cn"
Cohesion: 0.18
Nodes (8): root, healthy, open(), readyWorker(), test, publicConfig, config, @playwright/test

### Community 20 - "PasswordRecoveryMySqlTest.php"
Cohesion: 0.12
Nodes (15): aliases, components, composables, lib, ui, utils, iconLibrary, $schema (+7 more)

### Community 21 - "devDependencies"
Cohesion: 0.16
Nodes (5): {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}(), {closure#6}()

### Community 22 - "admin/components.json"
Cohesion: 0.15
Nodes (11): buildIdentity(), visit(), publicApp(), app, appEntry, buildId, config, configPath (+3 more)

### Community 23 - "bootstrap/app.php"
Cohesion: 0.12
Nodes (15): aliases, components, composables, lib, ui, utils, iconLibrary, $schema (+7 more)

### Community 24 - "pwa/vite.config.js"
Cohesion: 0.14
Nodes (8): delegatedProps, props, badgeVariants, delegatedProps, props, emits, modelValue, props

### Community 25 - "website/components.json"
Cohesion: 0.16
Nodes (4): AccessIsolationTest, FoundationVerifyGuardTest, RetiredModuleMigrationTest, TestCase

### Community 26 - "Badge.vue"
Cohesion: 0.21
Nodes (8): params, appConfig, routes, requireClient(), requireGuest(), transitions, fixture(), user

### Community 27 - "pwa.test.mjs"
Cohesion: 0.22
Nodes (8): buildConfig(), buildIdentity(), scan(), checkBuild(), scan(), root, publishBuild(), root

### Community 28 - "src/components/ui/button/index.js"
Cohesion: 0.18
Nodes (6): props, buttonVariants, props, buttonVariants, delegatedProps, props

### Community 29 - "tests/auth.test.js"
Cohesion: 0.26
Nodes (8): controller, AdminApiError, adminRequest(), createAdminAuth(), login(), logout(), adminAuth, adminState

### Community 31 - "access.vue"
Cohesion: 0.18
Nodes (8): result, root, config, directory, manifest, result, root, readConfiguration()

### Community 32 - "contracts.test.js"
Cohesion: 0.26
Nodes (6): app, buildId, pwa, pwaState, framework7-icons, framework7-vue

### Community 33 - "FoundationVerify.php"
Cohesion: 0.18
Nodes (13): busy, clearFeedback(), enter(), errors, form, leave(), message, prefix (+5 more)

### Community 35 - "devDependencies"
Cohesion: 0.21
Nodes (3): AdminSession, ClientSession, AccountSessionVersion

### Community 36 - "admin/src/App.vue"
Cohesion: 0.23
Nodes (6): AppServiceProvider, {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}()

### Community 37 - "ClientCsrf"
Cohesion: 0.17
Nodes (12): devDependencies, eslint, @eslint/js, eslint-plugin-vue, globals, jsdom, tailwindcss, @tailwindcss/vite (+4 more)

### Community 38 - "UserFactory.php"
Cohesion: 0.20
Nodes (7): check(), loggingOut, logout(), message, recovery, submit(), adminMessage()

### Community 44 - "StatusController"
Cohesion: 0.17
Nodes (12): scripts, build, check, check:pwa, dev, lint, lint:shared, preview (+4 more)

### Community 45 - "PasswordRecoveryMySqlTest"
Cohesion: 0.17
Nodes (11): dotenv, tldts, dependencies, dotenv, tldts, engines, node, name (+3 more)

### Community 46 - "Login.vue"
Cohesion: 0.22
Nodes (7): blockPwa(), buildId, config, configurePreviewServer(), configureServer(), root, shared

### Community 50 - "routes.js"
Cohesion: 0.22
Nodes (8): app, busy, email, errors, form, message, password, dispose()

### Community 51 - "createPwaManager"
Cohesion: 0.27
Nodes (3): AdminContext, ClientAuthContext, WebsitePublicContext

### Community 55 - "scripts"
Cohesion: 0.40
Nodes (3): clientAuth, clientState, framework7

### Community 56 - "FoundationVerify"
Cohesion: 0.36
Nodes (7): ApiError, createClientAuth(), authenticate(), check(), invalidate(), logout(), userOf()

### Community 57 - "WebsiteContent"
Cohesion: 0.20
Nodes (10): dependencies, class-variance-authority, cn, imask, just-validate, lucide, nuxt, reka-ui (+2 more)

### Community 58 - "WebsiteContentTest"
Cohesion: 0.22
Nodes (9): dependencies, class-variance-authority, cn, imask, just-validate, lucide, reka-ui, vue (+1 more)

### Community 59 - "nuxt.config.js"
Cohesion: 0.22
Nodes (9): scripts, build, check, check:build, dev, lint, lint:shared, preview (+1 more)

### Community 61 - "AdminAuthGuardsTest"
Cohesion: 0.39
Nodes (8): busy, enter(), leave(), logout(), message, offline(), verify(), authMessage()

### Community 62 - "StatusTest"
Cohesion: 0.25
Nodes (6): nuxt, publicConfig, root, serverConfig, shared, readServerConfiguration()

### Community 65 - "ClientAuthMySqlTest"
Cohesion: 0.25
Nodes (8): dependencies, framework7, framework7-icons, framework7-vue, imask, just-validate, lucide, vue

### Community 70 - "ref_vitest"
Cohesion: 0.29
Nodes (7): devDependencies, jsdom, tailwindcss, @tailwindcss/vite, tw-animate-css, @vitejs/plugin-vue, vitest

### Community 71 - "AdminStartSession.php"
Cohesion: 0.29
Nodes (7): scripts, build, check, check:build, dev, start, test

### Community 72 - "WebsiteSessionTest"
Cohesion: 0.33
Nodes (5): compilerOptions, baseUrl, checkJs, paths, include

### Community 78 - "DatabaseSeeder.php"
Cohesion: 0.33
Nodes (4): app, files, forms, result

### Community 80 - "artisan"
Cohesion: 0.40
Nodes (3): emits, modelValue, props

## Knowledge Gaps
- **21 isolated node(s):** `imask`, `jsdom`, `vite`, `vitest`, `vue` (+16 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 578 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **54 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `framework7-vue` connect `contracts.test.js` to `FoundationVerify.php`, `ClientAccount.vue`, `content.test.mjs`, `Illuminate\Http\Request`, `scripts`, `AdminAuthGuardsTest`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `User` (e.g. with `.test_changed_password_version_rejects_old_client_session_without_changing_account_type()` and `.test_links_use_configured_origins_and_fragments_not_request_host_or_query_tokens()`) actually correct?**
  _`User` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `imask`, `jsdom`, `vite` to the rest of the system?**
  _21 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `contracts.test.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.07150858849887975 - nodes in this community are weakly interconnected._
- **Why does `TestCase` connect `website/components.json` to `PasswordRecoveryGuardsTest`, `build.mjs`, `scripts`, `compilerOptions`, `hello.vue`, `admin/vite.config.js`, `admin/eslint.config.js`, `src/components/ui/input/Input.vue`, `ref_vue`, `pwa/package.json`, `AppServiceProvider`, `AppSyncTest`, `dependencies`, `dependencies`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `ClientCredentials` be split into smaller, more focused modules?**
  _Cohesion score 0.07474747474747474 - nodes in this community are weakly interconnected._
- **Why does `User` connect `executor/package.json` to `AdminAuthMySqlTest`, `ClientCredentials`, `devDependencies`, `devDependencies`, `hello.vue`, `AppServiceProvider`, `ref_vue`, `AppSyncTest`, `ClientAuthGuardsTest`, `verify-pwa.php`, `ApiError`, `dependencies`, `dependencies`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._