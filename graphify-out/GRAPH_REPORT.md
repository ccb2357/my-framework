# Graph Report - my-framework  (2026-12-10)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1363 nodes · 2501 edges · 96 communities (55 shown, 41 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 59 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `48a25b8b`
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
- fixtures.js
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
- ref_vitest
- WebsiteSessionTest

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
- `AccessIsolationTest` --inherits--> `TestCase`  [EXTRACTED]
  backend/tests/Feature/AccessIsolationTest.php → backend/tests/TestCase.php
- `AdminAuthGuardsTest` --inherits--> `TestCase`  [EXTRACTED]
  backend/tests/Feature/AdminAuthGuardsTest.php → backend/tests/TestCase.php

## Import Cycles
- None detected.

## Communities (96 total, 41 thin omitted)

### Community 0 - "contracts.test.mjs"
Cohesion: 0.07
Nodes (81): save(), prepareBackend(), args(), contained(), { getDomain }, load(), nonempty(), { parse } (+73 more)

### Community 1 - "ClientCredentials"
Cohesion: 0.05
Nodes (6): {closure#1}(), PasswordRecoveryController, OptionalInterfacesTest, {closure#1}(), PasswordRecoveryMailTest, PasswordRecoveryMySqlTest

### Community 2 - "ref_shared_forms"
Cohesion: 0.06
Nodes (10): AppSync, CreateAdministrator, FoundationVerify, WebsiteContentCommand, ClientAuthController, ClientCredentials, RecoveryCredentials, ClientValidation (+2 more)

### Community 3 - "composer.json"
Cohesion: 0.06
Nodes (30): checkPwa(), root, publishBuild(), copy(), root, blank(), cleanDraft(), draftStorage() (+22 more)

### Community 4 - "Illuminate\Database\Schema\Blueprint"
Cohesion: 0.08
Nodes (22): initDemoForm(), initAdminLogin(), initAuthForm(), initDemoForm(), setup(), fixture(), form, props (+14 more)

### Community 5 - "hello.vue"
Cohesion: 0.05
Nodes (43): autoload, autoload-dev, psr-4, psr-4, config, allow-plugins, optimize-autoloader, platform (+35 more)

### Community 6 - "User"
Cohesion: 0.08
Nodes (17): {closure#1}(), {closure#2}(), {closure#3}(), {closure#1}(), {closure#2}(), {closure#1}(), {closure#2}(), {closure#3}() (+9 more)

### Community 7 - "ClientAccount.vue"
Cohesion: 0.08
Nodes (4): BrevoTransport, {closure#2}(), MailServiceProvider, MailTransportTest

### Community 8 - "TestCase"
Cohesion: 0.07
Nodes (29): calendarParams, checked, cities, city, count, date, dialogResult, dirty (+21 more)

### Community 9 - "Recovery.vue"
Cohesion: 0.06
Nodes (30): devDependencies, eslint, @eslint/js, eslint-plugin-vue, globals, jsdom, @playwright/test, stylelint (+22 more)

### Community 10 - "pwa/package.json"
Cohesion: 0.12
Nodes (10): createProgress(), capture(), publicContentResource(), paths, backendFetch(), readClientSession(), readPublicContent(), config (+2 more)

### Community 11 - "AdminAuthGuardsTest.php"
Cohesion: 0.11
Nodes (6): Controller, StatusController, WebsiteContentController, HealthCheck, WebsiteContent, WebsiteContentTest

### Community 12 - "recovery.vue"
Cohesion: 0.08
Nodes (14): busy, logout(), message, { state, auth }, failed, feedback, form, phoneValue (+6 more)

### Community 13 - "ref_vue"
Cohesion: 0.12
Nodes (6): TestingDatabaseGuard, FoundationVerifyGuardTest, MySqlIntegrationTest, RetiredModuleMigrationTest, TestCase, TestingDatabaseGuardTest

### Community 14 - "content.test.mjs"
Cohesion: 0.14
Nodes (9): feedback, form, phoneValue, refresh(), state, form, props, state (+1 more)

### Community 16 - "Illuminate\Http\Request"
Cohesion: 0.13
Nodes (13): message, refresh(), state, statusClass, statusText, controller, form, props (+5 more)

### Community 17 - "admin/package.json"
Cohesion: 0.21
Nodes (13): bindContactForm(), mobileMaskOptions(), createRecovery(), submit(), recoveryForm(), accountEmailRules(), confirmationRules(), emailRules() (+5 more)

### Community 18 - "website/package.json"
Cohesion: 0.11
Nodes (18): engines, node, eslint, eslint-plugin-vue, globals, imask, jsdom, lucide (+10 more)

### Community 19 - "ref_cn"
Cohesion: 0.11
Nodes (17): class-variance-authority, reka-ui, tailwindcss, @tailwindcss/vite, @vueuse/core, just-validate, engines, node (+9 more)

### Community 20 - "PasswordRecoveryMySqlTest.php"
Cohesion: 0.15
Nodes (7): props, props, props, props, props, props, props

### Community 21 - "devDependencies"
Cohesion: 0.16
Nodes (3): Administrator, User, AccessIsolationTest

### Community 24 - "pwa/vite.config.js"
Cohesion: 0.18
Nodes (8): root, healthy, open(), readyWorker(), test, publicConfig, config, @playwright/test

### Community 25 - "website/components.json"
Cohesion: 0.24
Nodes (9): busy, enter(), leave(), message, offline(), verify(), clientAuth, clientState (+1 more)

### Community 26 - "Badge.vue"
Cohesion: 0.12
Nodes (15): aliases, components, composables, lib, ui, utils, iconLibrary, $schema (+7 more)

### Community 27 - "pwa.test.mjs"
Cohesion: 0.12
Nodes (15): engines, node, cn, imask, jsdom, tw-animate-css, vite, vitest (+7 more)

### Community 28 - "src/components/ui/button/index.js"
Cohesion: 0.16
Nodes (5): {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}(), {closure#6}()

### Community 29 - "tests/auth.test.js"
Cohesion: 0.15
Nodes (11): buildIdentity(), visit(), publicApp(), app, appEntry, buildId, config, configPath (+3 more)

### Community 30 - "fixtures.js"
Cohesion: 0.16
Nodes (15): busy, clearFeedback(), enter(), errors, form, leave(), message, prefix (+7 more)

### Community 31 - "access.vue"
Cohesion: 0.12
Nodes (15): aliases, components, composables, lib, ui, utils, iconLibrary, $schema (+7 more)

### Community 32 - "contracts.test.js"
Cohesion: 0.14
Nodes (8): delegatedProps, props, badgeVariants, delegatedProps, props, emits, modelValue, props

### Community 33 - "FoundationVerify.php"
Cohesion: 0.21
Nodes (8): params, appConfig, routes, requireClient(), requireGuest(), transitions, fixture(), user

### Community 34 - "build.mjs"
Cohesion: 0.22
Nodes (8): buildConfig(), buildIdentity(), scan(), checkBuild(), scan(), root, publishBuild(), root

### Community 35 - "devDependencies"
Cohesion: 0.18
Nodes (6): props, buttonVariants, props, buttonVariants, delegatedProps, props

### Community 36 - "admin/src/App.vue"
Cohesion: 0.26
Nodes (8): controller, AdminApiError, adminRequest(), createAdminAuth(), login(), logout(), adminAuth, adminState

### Community 37 - "ClientCsrf"
Cohesion: 0.18
Nodes (8): result, root, config, directory, manifest, result, root, readConfiguration()

### Community 38 - "UserFactory.php"
Cohesion: 0.26
Nodes (6): app, buildId, pwa, pwaState, framework7-icons, framework7-vue

### Community 39 - "scripts"
Cohesion: 0.21
Nodes (3): AdminSession, ClientSession, AccountSessionVersion

### Community 40 - "pwa/index.js"
Cohesion: 0.23
Nodes (6): AppServiceProvider, {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}()

### Community 41 - "executor/package.json"
Cohesion: 0.17
Nodes (12): devDependencies, eslint, @eslint/js, eslint-plugin-vue, globals, jsdom, tailwindcss, @tailwindcss/vite (+4 more)

### Community 42 - "admin/vite.config.js"
Cohesion: 0.20
Nodes (7): check(), loggingOut, logout(), message, recovery, submit(), adminMessage()

### Community 46 - "Login.vue"
Cohesion: 0.17
Nodes (11): dotenv, tldts, dependencies, dotenv, tldts, engines, node, name (+3 more)

### Community 47 - "Illuminate\Support\Facades\Auth"
Cohesion: 0.22
Nodes (7): blockPwa(), buildId, config, configurePreviewServer(), configureServer(), root, shared

### Community 48 - "AppSyncTest"
Cohesion: 0.22
Nodes (8): app, busy, email, errors, form, message, password, dispose()

### Community 49 - "ClientAuthGuardsTest"
Cohesion: 0.27
Nodes (3): AdminContext, ClientAuthContext, WebsitePublicContext

### Community 51 - "createPwaManager"
Cohesion: 0.36
Nodes (7): ApiError, createClientAuth(), authenticate(), check(), invalidate(), logout(), userOf()

### Community 52 - "ApiError"
Cohesion: 0.20
Nodes (10): dependencies, class-variance-authority, cn, imask, just-validate, lucide, nuxt, reka-ui (+2 more)

### Community 53 - "dependencies"
Cohesion: 0.22
Nodes (9): dependencies, class-variance-authority, cn, imask, just-validate, lucide, reka-ui, vue (+1 more)

### Community 54 - "dependencies"
Cohesion: 0.22
Nodes (9): scripts, build, check, check:build, dev, lint, lint:shared, preview (+1 more)

### Community 57 - "WebsiteContent"
Cohesion: 0.25
Nodes (6): nuxt, publicConfig, root, serverConfig, shared, readServerConfiguration()

### Community 60 - "ClientAuthForm.vue"
Cohesion: 0.25
Nodes (8): dependencies, framework7, framework7-icons, framework7-vue, imask, just-validate, lucide, vue

### Community 62 - "StatusTest"
Cohesion: 0.29
Nodes (7): devDependencies, jsdom, tailwindcss, @tailwindcss/vite, tw-animate-css, @vitejs/plugin-vue, vitest

### Community 63 - "dependencies"
Cohesion: 0.29
Nodes (7): scripts, build, check, check:build, dev, start, test

### Community 64 - "AdminAuthMySqlTest"
Cohesion: 0.33
Nodes (5): compilerOptions, baseUrl, checkJs, paths, include

### Community 68 - "scripts"
Cohesion: 0.33
Nodes (4): app, files, forms, result

### Community 70 - "ref_vitest"
Cohesion: 0.40
Nodes (3): emits, modelValue, props

## Knowledge Gaps
- **21 isolated node(s):** `imask`, `jsdom`, `vite`, `vitest`, `vue` (+16 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 577 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **41 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `framework7-vue` connect `UserFactory.php` to `TestCase`, `Illuminate\Http\Request`, `website/package.json`, `website/components.json`, `fixtures.js`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `User` (e.g. with `.test_changed_password_version_rejects_old_client_session_without_changing_account_type()` and `.test_links_use_configured_origins_and_fragments_not_request_host_or_query_tokens()`) actually correct?**
  _`User` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `imask`, `jsdom`, `vite` to the rest of the system?**
  _21 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `contracts.test.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.07150858849887975 - nodes in this community are weakly interconnected._
- **Why does `TestCase` connect `ref_vue` to `ref_shared_forms`, `PasswordRecoveryGuardsTest`, `User`, `AdminAuthGuardsTest.php`, `rules.js`, `routes.js`, `devDependencies`, `admin/components.json`, `bootstrap/app.php`, `FoundationVerify`, `WebsiteContentTest`, `AdminAuthGuardsTest`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `ClientCredentials` be split into smaller, more focused modules?**
  _Cohesion score 0.05432692307692308 - nodes in this community are weakly interconnected._
- **Why does `User` connect `devDependencies` to `ClientCredentials`, `ref_shared_forms`, `User`, `scripts`, `WebsiteSessionTest`, `PasswordRecoveryMySqlTest`, `rules.js`, `routes.js`, `admin/components.json`, `bootstrap/app.php`, `WebsiteContentTest`, `nuxt.config.js`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._