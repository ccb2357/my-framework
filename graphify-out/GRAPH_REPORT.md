# Graph Report - my-framework  (2026-11-23)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1269 nodes · 2306 edges · 103 communities (55 shown, 48 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 50 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4209f404`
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
- compilerOptions
- AdminStartSession.php
- WebsiteSessionTest
- LucideIcon.vue
- src/components/ui/input/Input.vue
- AppServiceProvider
- DatabaseSeeder.php
- pwa/src/App.vue

## God Nodes (most connected - your core abstractions)
1. `TestCase` - 37 edges
2. `requireThat()` - 30 edges
3. `User` - 28 edges
4. `Administrator` - 24 edges
5. `docker()` - 16 edges
6. `AccountPasswordReset` - 15 edges
7. `PasswordRecoveryMySqlTest` - 13 edges
8. `generate()` - 13 edges
9. `ClientCredentials` - 12 edges
10. `jsonOutput()` - 12 edges

## Surprising Connections (you probably didn't know these)
- `fixture()` --calls--> `createClientAuth()`  [EXTRACTED]
  pwa/tests/unit/client-auth.test.mjs → pwa/src/services/client-auth.js
- `WebsiteContentMySqlTest` --inherits--> `TestCase`  [EXTRACTED]
  backend/tests/Feature/WebsiteContentMySqlTest.php → backend/tests/TestCase.php
- `TestingDatabaseGuardTest` --inherits--> `TestCase`  [EXTRACTED]
  backend/tests/Unit/TestingDatabaseGuardTest.php → backend/tests/TestCase.php
- `StatusController` --inherits--> `Controller`  [EXTRACTED]
  backend/app/Http/Controllers/StatusController.php → backend/app/Http/Controllers/Controller.php
- `PasswordRecoveryMySqlTest` --inherits--> `TestCase`  [EXTRACTED]
  backend/tests/Feature/PasswordRecoveryMySqlTest.php → backend/tests/TestCase.php

## Import Cycles
- None detected.

## Communities (103 total, 48 thin omitted)

### Community 0 - "contracts.test.mjs"
Cohesion: 0.06
Nodes (83): result, root, save(), args(), contained(), { getDomain }, load(), nonempty() (+75 more)

### Community 1 - "ClientCredentials"
Cohesion: 0.07
Nodes (7): AdminAuthController, ClientAuthController, {closure#1}(), PasswordRecoveryController, ClientCredentials, RecoveryCredentials, ClientValidation

### Community 2 - "ref_shared_forms"
Cohesion: 0.08
Nodes (22): initDemoForm(), initAdminLogin(), initAuthForm(), initDemoForm(), setup(), fixture(), form, props (+14 more)

### Community 3 - "composer.json"
Cohesion: 0.05
Nodes (41): autoload, autoload-dev, psr-4, psr-4, config, allow-plugins, optimize-autoloader, platform (+33 more)

### Community 4 - "Illuminate\Database\Schema\Blueprint"
Cohesion: 0.08
Nodes (17): {closure#1}(), {closure#2}(), {closure#3}(), {closure#1}(), {closure#2}(), {closure#1}(), {closure#2}(), {closure#3}() (+9 more)

### Community 5 - "hello.vue"
Cohesion: 0.07
Nodes (29): calendarParams, checked, cities, city, count, date, dialogResult, dirty (+21 more)

### Community 6 - "User"
Cohesion: 0.14
Nodes (3): Administrator, User, AccountPasswordReset

### Community 7 - "ClientAccount.vue"
Cohesion: 0.08
Nodes (14): busy, logout(), message, { state, auth }, failed, feedback, form, phoneValue (+6 more)

### Community 8 - "TestCase"
Cohesion: 0.10
Nodes (6): AccessIsolationTest, CsrfTest, FoundationVerifyGuardTest, MySqlIntegrationTest, RetiredModuleMigrationTest, TestCase

### Community 9 - "Recovery.vue"
Cohesion: 0.14
Nodes (9): feedback, form, phoneValue, refresh(), state, form, props, state (+1 more)

### Community 10 - "pwa/package.json"
Cohesion: 0.10
Nodes (21): engines, node, @eslint/js, globals, imask, jsdom, vite, vitest (+13 more)

### Community 12 - "recovery.vue"
Cohesion: 0.13
Nodes (13): message, refresh(), state, statusClass, statusText, controller, form, props (+5 more)

### Community 13 - "ref_vue"
Cohesion: 0.20
Nodes (12): busy, enter(), leave(), logout(), message, offline(), verify(), authMessage() (+4 more)

### Community 14 - "content.test.mjs"
Cohesion: 0.17
Nodes (8): publicContentResource(), paths, backendFetch(), readClientSession(), readPublicContent(), config, item, config

### Community 15 - "rules.js"
Cohesion: 0.21
Nodes (13): bindContactForm(), mobileMaskOptions(), createRecovery(), submit(), recoveryForm(), accountEmailRules(), confirmationRules(), emailRules() (+5 more)

### Community 16 - "Illuminate\Http\Request"
Cohesion: 0.18
Nodes (8): AdminContext, ClientAuthContext, WebsitePublicContext, {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}()

### Community 17 - "admin/package.json"
Cohesion: 0.11
Nodes (17): engines, node, cn, imask, jsdom, reka-ui, tw-animate-css, vite (+9 more)

### Community 18 - "website/package.json"
Cohesion: 0.11
Nodes (17): class-variance-authority, tailwindcss, @tailwindcss/vite, @vueuse/core, just-validate, lucide, engines, node (+9 more)

### Community 19 - "ref_cn"
Cohesion: 0.15
Nodes (7): props, props, props, props, props, props, props

### Community 21 - "devDependencies"
Cohesion: 0.11
Nodes (18): devDependencies, eslint, @eslint/js, eslint-plugin-vue, globals, jsdom, @playwright/test, stylelint (+10 more)

### Community 22 - "admin/components.json"
Cohesion: 0.12
Nodes (15): aliases, components, composables, lib, ui, utils, iconLibrary, $schema (+7 more)

### Community 23 - "bootstrap/app.php"
Cohesion: 0.16
Nodes (5): {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}(), {closure#6}()

### Community 24 - "pwa/vite.config.js"
Cohesion: 0.14
Nodes (11): buildIdentity(), visit(), publicApp(), app, appEntry, buildId, config, configPath (+3 more)

### Community 25 - "website/components.json"
Cohesion: 0.12
Nodes (15): aliases, components, composables, lib, ui, utils, iconLibrary, $schema (+7 more)

### Community 26 - "Badge.vue"
Cohesion: 0.14
Nodes (8): delegatedProps, props, badgeVariants, delegatedProps, props, emits, modelValue, props

### Community 27 - "pwa.test.mjs"
Cohesion: 0.24
Nodes (10): checkPwa(), root, publishBuild(), copy(), root, blank(), cleanDraft(), draftStorage() (+2 more)

### Community 28 - "src/components/ui/button/index.js"
Cohesion: 0.18
Nodes (6): props, buttonVariants, props, buttonVariants, delegatedProps, props

### Community 29 - "tests/auth.test.js"
Cohesion: 0.26
Nodes (8): controller, AdminApiError, adminRequest(), createAdminAuth(), login(), logout(), adminAuth, adminState

### Community 30 - "fixtures.js"
Cohesion: 0.24
Nodes (6): root, healthy, open(), readyWorker(), test, @playwright/test

### Community 31 - "access.vue"
Cohesion: 0.18
Nodes (13): busy, clearFeedback(), enter(), errors, form, leave(), message, prefix (+5 more)

### Community 32 - "contracts.test.js"
Cohesion: 0.24
Nodes (8): buildConfig(), buildIdentity(), scan(), checkBuild(), scan(), root, publishBuild(), root

### Community 34 - "build.mjs"
Cohesion: 0.21
Nodes (7): config, directory, manifest, result, root, checkBuild(), readConfiguration()

### Community 35 - "devDependencies"
Cohesion: 0.17
Nodes (12): devDependencies, eslint, @eslint/js, eslint-plugin-vue, globals, jsdom, tailwindcss, @tailwindcss/vite (+4 more)

### Community 36 - "admin/src/App.vue"
Cohesion: 0.20
Nodes (7): check(), loggingOut, logout(), message, recovery, submit(), adminMessage()

### Community 39 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, build, check, check:pwa, dev, lint, lint:shared, preview (+4 more)

### Community 40 - "pwa/index.js"
Cohesion: 0.23
Nodes (5): app, buildId, pwa, pwaState, framework7-icons

### Community 41 - "executor/package.json"
Cohesion: 0.17
Nodes (11): dotenv, tldts, dependencies, dotenv, tldts, engines, node, name (+3 more)

### Community 42 - "admin/vite.config.js"
Cohesion: 0.22
Nodes (7): blockPwa(), buildId, config, configurePreviewServer(), configureServer(), root, shared

### Community 43 - "Illuminate\Console\Command"
Cohesion: 0.25
Nodes (3): AppSync, CreateAdministrator, WebsiteContentCommand

### Community 44 - "StatusController"
Cohesion: 0.27
Nodes (3): Controller, StatusController, HealthCheck

### Community 46 - "Login.vue"
Cohesion: 0.22
Nodes (8): app, busy, email, errors, form, message, password, dispose()

### Community 47 - "Illuminate\Support\Facades\Auth"
Cohesion: 0.29
Nodes (3): AdminSession, ClientSession, AccountSessionVersion

### Community 50 - "routes.js"
Cohesion: 0.31
Nodes (5): requireClient(), requireGuest(), transitions, fixture(), user

### Community 51 - "createPwaManager"
Cohesion: 0.24
Nodes (6): createPwaManager(), checkUpdate(), destroy(), needReload(), start(), fixture()

### Community 52 - "ApiError"
Cohesion: 0.36
Nodes (7): ApiError, createClientAuth(), authenticate(), check(), invalidate(), logout(), userOf()

### Community 53 - "dependencies"
Cohesion: 0.20
Nodes (10): dependencies, class-variance-authority, cn, imask, just-validate, lucide, nuxt, reka-ui (+2 more)

### Community 54 - "dependencies"
Cohesion: 0.22
Nodes (9): dependencies, class-variance-authority, cn, imask, just-validate, lucide, reka-ui, vue (+1 more)

### Community 55 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, build, check, check:build, dev, lint, lint:shared, preview (+1 more)

### Community 59 - "nuxt.config.js"
Cohesion: 0.25
Nodes (6): nuxt, publicConfig, root, serverConfig, shared, readServerConfiguration()

### Community 60 - "ClientAuthForm.vue"
Cohesion: 0.22
Nodes (7): { auth }, busy, form, message, props, ready, values

### Community 63 - "dependencies"
Cohesion: 0.25
Nodes (8): dependencies, framework7, framework7-icons, framework7-vue, imask, just-validate, lucide, vue

### Community 67 - "devDependencies"
Cohesion: 0.29
Nodes (7): devDependencies, jsdom, tailwindcss, @tailwindcss/vite, tw-animate-css, @vitejs/plugin-vue, vitest

### Community 68 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, check, check:build, dev, start, test

### Community 69 - "compilerOptions"
Cohesion: 0.33
Nodes (5): compilerOptions, baseUrl, checkJs, paths, include

### Community 75 - "src/components/ui/input/Input.vue"
Cohesion: 0.40
Nodes (3): emits, modelValue, props

## Knowledge Gaps
- **21 isolated node(s):** `imask`, `jsdom`, `vite`, `vitest`, `vue` (+16 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 544 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **48 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TestCase` connect `TestCase` to `AdminAuthMySqlTest`, `ClientAuthMySqlTest`, `PasswordRecoveryGuardsTest`, `FoundationVerify.php`, `Illuminate\Database\Schema\Blueprint`, `User`, `WebsiteSessionTest`, `AdminAuthGuardsTest.php`, `PasswordRecoveryMySqlTest`, `AppSyncTest`, `ClientAuthGuardsTest`, `PasswordRecoveryMySqlTest.php`, `WebsiteContentTest`, `AdminAuthGuardsTest`, `StatusTest`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **What connects `imask`, `jsdom`, `vite` to the rest of the system?**
  _21 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `contracts.test.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.06116207951070336 - nodes in this community are weakly interconnected._
- **Why does `framework7-vue` connect `ref_vue` to `pwa/index.js`, `pwa/package.json`, `hello.vue`, `access.vue`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `ClientCredentials` be split into smaller, more focused modules?**
  _Cohesion score 0.06887755102040816 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `scripts` to `pwa/package.json`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `ref_shared_forms` be split into smaller, more focused modules?**
  _Cohesion score 0.07678075855689177 - nodes in this community are weakly interconnected._