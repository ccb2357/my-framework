# Instalação — My Framework

## 1. Preparar a pasta e a configuração

Mantenha `my-framework` e `infra` lado a lado em `C:\var\www` (Windows) ou `/var/www` (Linux). Extraia sem criar outra pasta interna e adapte nomes, portas e rede ao ambiente.

Os caminhos relativos do Compose funcionam nos dois sistemas. Execute o bootstrap dentro de `infra`. Preserve arquivos privados e volumes existentes.

Prepare o arquivo de configuração central **manualmente**:

   - Abra a pasta `C:\var\www\my-framework` no Explorador de Arquivos.
   - Se `.env.foundation` ainda não existir, copie o arquivo `.env.foundation.example` nessa mesma pasta e renomeie a cópia para `.env.foundation`, sem acrescentar `.txt` ao nome.
   - Se `.env.foundation` já existir, mantenha o arquivo atual; não o substitua pelo exemplo.
   - Abra `.env.foundation` no VSCode ou em outro editor de texto, confira os campos e salve as alterações.

### Escolher componentes

Os quatro campos ausentes mantêm tudo habilitado. Para usar **somente PWA, sem Laravel/MySQL**:

```env
PWA_ENABLED=true
ADMIN_ENABLED=false
WEBSITE_ENABLED=false
BACKEND_ENABLED=false
```

Preencha apenas domínio/URL e portas da PWA. Não precisa de PHP-FPM, banco, SMTP, admin, website ou seus certificados. Aplique somente os trechos de `.foundation-installation.md`; ignore neste guia as etapas dos componentes desabilitados. O bootstrap instala/publica apenas os habilitados.

Backend inclui Laravel e MySQL; admin exige backend. PWA/website aceitam backend ligado ou desligado. Para a fundação completa, use `true` nos quatro campos. Desabilitar não apaga arquivos, bancos ou volumes nem para contêineres existentes. Após mudar a seleção, repita o bootstrap; `--force` só é exigido para backend em produção.

Os exemplos deste guia usam:

| Interface | Domínio local | Dev | Prévia |
| --- | --- | --- | --- |
| PWA | my-framework.localhost | 5180 | 5181 |
| Admin | admin.my-framework.localhost | 5182 | 5183 |
| Website | website.my-framework.localhost | 5184 | — |

**Ambiente local — seu computador:**

- `APP_ENV=local`.
- `PROJECT_SLUG`: mesmo nome da pasta do projeto, por exemplo `my-framework`.
- `PWA_LOCAL_DOMAIN`: domínio local da PWA, por exemplo `my-framework.localhost`.
- `ADMIN_LOCAL_DOMAIN`: deixe vazio para usar `admin.my-framework.localhost` automaticamente.
- `WEBSITE_LOCAL_DOMAIN`: domínio do website, por exemplo `website.my-framework.localhost`.
- `CLIENT_SESSION_DOMAIN`: deixe vazio para derivar o domínio comum da PWA e do website.
- `PWA_PRODUCTION_URL`, `ADMIN_PRODUCTION_URL` e `WEBSITE_PRODUCTION_URL`: vazios no ambiente local.

**Portas locais:**

- `PWA_DEV_PORT` e `PWA_PREVIEW_PORT`: desenvolvimento e prévia da PWA.
- `ADMIN_DEV_PORT` e `ADMIN_PREVIEW_PORT`: desenvolvimento e prévia do admin.
- `WEBSITE_DEV_PORT`: desenvolvimento do website (5184).
- Somente as portas habilitadas precisam ser diferentes e estar livres.

**Produção — na VPS:**

- `APP_ENV=production`.
- `PWA_PRODUCTION_URL`: endereço HTTPS real da PWA, por exemplo `https://app.meu-dominio.com.br`.
- `ADMIN_PRODUCTION_URL`: endereço HTTPS do admin, por exemplo `https://admin.meu-dominio.com.br`.
- `WEBSITE_PRODUCTION_URL`: endereço HTTPS do website, por exemplo `https://meu-dominio.com.br`.
- PWA e website devem pertencer ao mesmo domínio de sessão; não use domínios independentes.
- Configure DNS e HTTPS somente para os domínios habilitados. O contêiner do website também precisa alcançar seu domínio HTTPS para consultar o backend.
- `NGINX_CERT_NAME`: nome do certificado compartilhado em `/etc/letsencrypt/live/<nome>`. Exemplo: `NGINX_CERT_NAME=my-framework.meu-dominio.com.br`. O certificado deve cobrir os hosts habilitados. Vazio mantém um caminho por host.
- Após definir o nome, execute o bootstrap e aplique os blocos Nginx gerados; ele não emite certificados nem edita o Nginx.

O bootstrap gera `.foundation-installation.md` na raiz, com os blocos Compose/Nginx e resumo do ambiente. Use esse arquivo quando houver pendência de infraestrutura.

**Com backend ativo, o bootstrap gera os arquivos internos do Laravel/testing e as configurações públicas das interfaces habilitadas, preservando as chaves existentes; não é necessário criar ou preencher esses arquivos manualmente.**

<!-- BEGIN FOUNDATION INSTALL INFRA -->

## 2. Preparar serviços Node, mount, volumes e sites

### 2.1 Serviços Node no Compose existente

Arquivo de destino: `C:/var/www/infra/docker-compose.yml`.

```yaml
services:
    my-framework-node:
        image: node:22-alpine
        working_dir: /app
        volumes:
            - type: bind
              source: ../my-framework/pwa
              target: /app
            - type: bind
              source: ../my-framework/shared
              target: /shared
              read_only: true
            - my_framework_node_modules:/app/node_modules
        ports:
            - "127.0.0.1:5180:5173"
        networks:
            - infra_network
        profiles:
            - dev
    my-framework-admin-node:
        image: node:22-alpine
        working_dir: /app
        volumes:
            - type: bind
              source: ../my-framework/admin
              target: /app
            - type: bind
              source: ../my-framework/shared
              target: /shared
              read_only: true
            - my_framework_admin_node_modules:/app/node_modules
        ports:
            - "127.0.0.1:5182:5173"
        networks:
            - infra_network
        profiles:
            - dev
    my-framework-website-node:
        image: node:22-bookworm-slim
        working_dir: /app
        command: ["node", "scripts/start.mjs"]
        restart: unless-stopped
        environment:
            NODE_ENV: production
            NITRO_HOST: 0.0.0.0
            NITRO_PORT: 3000
        volumes:
            - type: bind
              source: ../my-framework/website
              target: /app
            - type: bind
              source: ../my-framework/shared
              target: /shared
              read_only: true
            - my_framework_website_node_modules:/app/node_modules
        expose:
            - "3000"
        networks:
            - infra_network
        profiles:
            - website
```

### 2.2 Mount vendor no PHP-FPM existente

No mesmo Compose, localizar `services.php-fpm.volumes` e acrescentar somente a linha abaixo. Preservar os mounts atuais; não criar outro serviço PHP nem substituir sua lista de volumes.

```yaml
- my_framework_vendor:/var/www/my-framework/backend/vendor
```

### 2.3 Declaração dos volumes ao final do Compose

No mesmo arquivo, mesclar estas declarações no bloco `volumes` de nível raiz, no mesmo nível de `services` e `networks`.

```yaml
volumes:
    my_framework_vendor:
        name: my_framework_vendor
    my_framework_node_modules:
        name: my_framework_node_modules
    my_framework_admin_node_modules:
        name: my_framework_admin_node_modules
    my_framework_website_node_modules:
        name: my_framework_website_node_modules
```

### 2.4 Sites Nginx

No arquivo de sites ativo do Nginx, acrescentar o bloco abaixo preservando os outros sites. Nesta infraestrutura local, o destino é `C:\var\www\infra\nginx\sites_local.conf`. Em produção, usar o arquivo realmente montado e conferir os certificados. PWA: `pwa/dist`; admin: `admin/dist`; website: proxy para Nuxt. Rotas técnicas seguem para Laravel. Substitua o bloco anterior deste projeto, sem duplicar o server_name.

```nginx
# PWA FOUNDATION: my-framework
server {
    listen 80;
    server_name my-framework.localhost;
    root "/var/www/my-framework/pwa/dist";
    index index.html;
    charset utf-8;
    add_header Cache-Control "no-cache" always;

    location = /sw.js { try_files $uri =404; add_header Cache-Control "no-cache" always; add_header Service-Worker-Allowed "/"; }
    location = /manifest.webmanifest { types { application/manifest+json webmanifest; } try_files $uri =404; add_header Cache-Control "no-cache" always; }
    location = /index.html { try_files $uri =404; add_header Cache-Control "no-cache" always; }
    location /assets/ { try_files $uri =404; add_header Cache-Control "public, max-age=31536000, immutable"; }
    location ~ /\. { deny all; }
    location ~ ^/(api|sanctum|up|status)(/|$) { rewrite ^ /index.php last; }
    location = /index.php {
        internal;
        include fastcgi_params;
        fastcgi_pass php-fpm:9000;
        fastcgi_param SCRIPT_FILENAME "/var/www/my-framework/backend/public/index.php";
        fastcgi_param DOCUMENT_ROOT "/var/www/my-framework/backend/public";
        
        add_header Cache-Control "no-store" always;
    }
    location ~* \.php(/|$) { return 404; }
    location / { try_files $uri $uri/ /index.html; }
}

# ADMIN FOUNDATION: my-framework
server {
    listen 80;
    server_name admin.my-framework.localhost;
    root "/var/www/my-framework/admin/dist";
    index index.html;
    charset utf-8;
    add_header Cache-Control "no-cache" always;

    location = /sw.js { return 404; }
    location = /manifest.webmanifest { return 404; }
    location = /offline.html { return 404; }
    location = /index.html { try_files $uri =404; add_header Cache-Control "no-cache" always; }
    location /assets/ { try_files $uri =404; add_header Cache-Control "public, max-age=31536000, immutable"; }
    location ~ /\. { deny all; }
    location ~ ^/(api|sanctum|up|status)(/|$) { rewrite ^ /index.php last; }
    location = /index.php {
        internal;
        include fastcgi_params;
        fastcgi_pass php-fpm:9000;
        fastcgi_param SCRIPT_FILENAME "/var/www/my-framework/backend/public/index.php";
        fastcgi_param DOCUMENT_ROOT "/var/www/my-framework/backend/public";
        
        add_header Cache-Control "no-store" always;
    }
    location ~* \.php(/|$) { return 404; }
    location / { try_files $uri $uri/ /index.html; }
}

# WEBSITE FOUNDATION: my-framework
server {
    listen 80;
    server_name website.my-framework.localhost;
    charset utf-8;
    resolver 127.0.0.11 valid=10s ipv6=off;
    location ~ /\. { deny all; }
    location ~ ^/(api|sanctum|up|status)(/|$) { rewrite ^ /index.php last; }
    location = /index.php {
        internal;
        include fastcgi_params;
        fastcgi_pass php-fpm:9000;
        fastcgi_param SCRIPT_FILENAME "/var/www/my-framework/backend/public/index.php";
        fastcgi_param DOCUMENT_ROOT "/var/www/my-framework/backend/public";
        
        add_header Cache-Control "no-store" always;
    }
    location ~* \.php(/|$) { return 404; }
    location / {
        set $website_upstream my-framework-website-node:3000;
        proxy_pass http://$website_upstream;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-For $remote_addr;
    }
}
```

<!-- END FOUNDATION INSTALL INFRA -->

## 3. Validar e aplicar a infraestrutura

Entre na pasta da infraestrutura e valide o Compose:

```cmd
cd /d C:\var\www\infra
docker compose --profile dev --profile website config --quiet
```

A validação `config --quiet` não mostra nada quando está correta.

## 4. Construir a imagem do executor

No **Prompt de Comando (CMD)**:

```cmd
cd /d C:\var\www\infra
docker build -t my-framework-bootstrap:0.1.0 ../my-framework/scripts/bootstrap
```

## 5. Executar o bootstrap

Com os três serviços Node, volumes, mount PHP-FPM e sites Nginx configurados, execute **dentro da pasta `infra`**. O comando usa `source=..` e é o mesmo no CMD do Windows e no terminal Linux; em produção, acrescente `--force` ao final:

```cmd
docker run --rm -t --workdir /var/www/infra --env FOUNDATION_PROJECTS_ROOT=/var/www --mount type=bind,source=..,target=/var/www --mount type=bind,source=/var/run/docker.sock,target=/var/run/docker.sock --network infra_network my-framework-bootstrap:0.1.0 --project /var/www/my-framework
```

`-t` habilita o terminal interativo para exibir o spinner; omita ao redirecionar a saída ou executar em automações.

Quando o comando terminar e o prompt voltar, execute separadamente:

```cmd
echo %ERRORLEVEL%
```

O código esperado ao concluir esta etapa é **0**. Se retornar **2**, ainda existe alguma pendência: leia a lista exibida, confira as alterações da etapa 2, aplique-as conforme a etapa 3 e repita este comando. Não é necessário refazer as etapas que já estiverem corretas. Código **1** indica erro; envie a mensagem para análise.

O bootstrap compila, inicia/atualiza o website e confere o acesso automaticamente.

## 6. Conferir o resultado

Confira:

- [Hello/PWA](http://my-framework.localhost/)
- [Hello Website](http://website.my-framework.localhost/)
- [Login/Dashboard administrativa](http://admin.my-framework.localhost/)
- [Status do backend e banco](http://my-framework.localhost/status)
- [Mesmo diagnóstico em JSON](http://my-framework.localhost/api/v1/status)
- [Verificação básica do Laravel](http://my-framework.localhost/up)

### Cadastro, login e logout dos clientes

1. No website, clique **Criar conta**; o cadastro abre **Minha conta**, sem confirmação de e-mail.
2. Abra a PWA pelo domínio Nginx e acesse **Minha conta**: deve usar a mesma sessão. Teste o login no sentido inverso.
3. Saia em uma interface e volte à outra: ao navegar/recarregar ou recuperar foco, deve pedir login. O admin continua conectado.
4. **Esqueci minha senha** no website envia o link para o próprio website, usando o provedor de e-mail configurado. Nova solicitação após 60 segundos; redefinir não autentica automaticamente.

**Atualização desta base:** reconstrua a imagem da etapa 4, repita o bootstrap da etapa 5 e aceite **Atualizar aplicativo** na PWA. Clientes precisam entrar novamente; contas/senhas são preservadas. Admin mantém sessão própria. Teste a integração pelos domínios; `localhost:porta` é outro contexto de cookies.

### Criar e acessar o administrador

Na pasta infra, execute (adapte my-framework ao nome da sua pasta):

```cmd
docker compose exec -it -w /var/www/my-framework/backend php-fpm php artisan admin:create admin@example.com --name="Administrador"
```

Informe e confirme a senha no terminal (mínimo 8 caracteres); ela não aparece enquanto digita. O e-mail será o login da conta, independente dos clientes. O comando cria somente um administrador e recusa outra criação sem alterar a conta existente. Não há cadastro público. Configure o envio de e-mail conforme a seção abaixo.

1. Abra o domínio administrativo e entre. Confira nome/e-mail, recarregue e teste **Sair**; a Dashboard deve voltar ao login.
2. Confira campos vazios, senha incorreta e limite de tentativas.
3. Mantenha cliente e admin conectados, inclusive nas portas Vite respectivas. Saia de um e recarregue o outro: ele deve continuar conectado. Repita no sentido inverso.
4. Execute a suíte Laravel da seção **Verificações e testes**, no MySQL testing.

Se alterar o frontend administrativo, gere o build com `vite.cmd build` na pasta admin; no Vite dev, basta salvar. O bootstrap publica ambos os builds. Cookies/CSRF administrativos são próprios, sem preencher outro .env.

### Recuperação de senha por e-mail

No `.env.foundation`, **mantenha apenas um dos blocos abaixo**. O outro pode ser excluído. No exemplo, Brevo está comentado; para usá-lo, remova o bloco SMTP e descomente o bloco Brevo.

```env
# Provedor de envio de e-mails Gmail ou outros
MAIL_PROVIDER=smtp
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SCHEME=smtp
SMTP_USER=meu-email@gmail.com
SMTP_PASS="senha_de_app_aqui"
SMTP_FROM_ADDRESS=meu-email@gmail.com
SMTP_FROM_NAME="My Framework"
```

```env
# Provedor de envio de e-mails Brevo
MAIL_PROVIDER=brevo
MAIL_FROM_ADDRESS=meu-email@gmail.com
MAIL_FROM_NAME="My Framework"
BREVO_API_KEY="api_key_aqui"
```

Brevo exige remetente autorizado. Preencha os dados e repita o bootstrap. Teste em **Esqueci minha senha** com uma conta existente.

Aguarde **60 segundos** antes de solicitar outro e-mail de recuperação para a mesma conta.

## 7. Desenvolvimento (opcional)

No **CMD**, abra a pasta indicada e execute o comando desejado:

| Interface | Abrir pasta | Desenvolvimento | Build | Acesso dev |
| --- | --- | --- | --- | --- |
| PWA | `cd /d C:\var\www\my-framework\pwa` | `vite dev` | `vite build` | [localhost:5180](http://localhost:5180) |
| Admin | `cd /d C:\var\www\my-framework\admin` | `vite dev` | `vite build` | [localhost:5182](http://localhost:5182) |
| Website | `cd /d C:\var\www\my-framework\website` | `nuxt dev` | `nuxt build` | [localhost:5184](http://localhost:5184) |

### Conteúdo dinâmico do website

Na pasta `infra`:

| Ação | Comando |
| --- | --- |
| Publicar ou atualizar | `docker compose exec -T -w /var/www/my-framework/backend php-fpm php artisan website:content "Conteudo publicado" --body="Texto vindo do Laravel."` |
| Remover exemplo | `docker compose exec -T -w /var/www/my-framework/backend php-fpm php artisan website:content --clear` |

## Android por USB

Acesse pelo Chrome do celular via cabo USB, sem depender do Wi-Fi.

### Preparação inicial — uma vez

| Onde | Preparação |
| --- | --- |
| Windows | Baixe [SDK Platform-Tools](https://developer.android.com/tools/releases/platform-tools) e extraia em `C:\tools\platform-tools`. Confira `adb.exe`; dispensa Android Studio e alteração do PATH. |
| Android | Ative as opções do desenvolvedor e **Depuração USB**. Em Samsung: Configurações → Sobre o telefone → Informações do software → toque sete vezes em Número de compilação. |
| Conexão | Conecte um cabo de dados, desbloqueie o celular e autorize a depuração USB. Autorização permanente somente em computador de confiança. |

Exemplos: `PWA_DEV_PORT=5180`, `PWA_PREVIEW_PORT=5181` e serviço `my-framework-node`. Ajuste aos seus valores.

### Desenvolvimento

Sem service worker nem instalação da PWA; alterações aparecem ao salvar.

| Passo | Comando ou acesso |
| --- | --- |
| No CMD, abrir a pasta | `cd /d C:\var\www\my-framework\pwa` |
| Iniciar e manter aberto | `vite dev` |
| Em outro CMD, criar túnel | `C:\tools\platform-tools\adb.exe reverse tcp:5180 tcp:5180` |
| Chrome do celular | [localhost:5180](http://localhost:5180) |

### Instalação e offline

O bootstrap já gera o build. Se alterou a PWA, execute `vite build` na pasta `pwa` antes de iniciar a prévia.

| Passo | Comando ou acesso |
| --- | --- |
| No CMD, abrir a infraestrutura | `cd /d C:\var\www\infra` |
| Iniciar prévia e manter aberto | `docker compose --profile dev run --rm --no-deps -p 127.0.0.1:5181:4173 my-framework-node npm run preview` |
| Em outro CMD, criar túnel | `C:\tools\platform-tools\adb.exe reverse tcp:5181 tcp:5181` |
| Chrome do celular | [localhost:5181](http://localhost:5181) → **Instalar aplicativo** ou menu do Chrome |

### Encerrar

Pressione **Ctrl+C** no terminal do Vite/prévia e remova somente o túnel utilizado:

| Modo | Comando |
| --- | --- |
| Desenvolvimento | `C:\tools\platform-tools\adb.exe reverse --remove tcp:5180` |
| Prévia | `C:\tools\platform-tools\adb.exe reverse --remove tcp:5181` |

## Verificações e testes

No **CMD**, abra a pasta `infra` e execute um comando por vez:

```cmd
cd /d C:\var\www\infra
```

### Backend

Testes:

```cmd
docker compose exec -T -w /var/www/my-framework/backend php-fpm php artisan test --env=testing
```

Conferir formatação PHP:

```cmd
docker compose exec -T -w /var/www/my-framework/backend php-fpm php vendor/bin/pint --test
```

### Bootstrap

```cmd
docker run --rm --workdir /var/www/infra --mount type=bind,source=..,target=/var/www --entrypoint node my-framework-bootstrap:0.1.0 --test /var/www/my-framework/scripts/bootstrap/tests/contracts.test.mjs /var/www/my-framework/scripts/bootstrap/tests/orchestration.test.mjs
```

### PWA

```cmd
docker compose --profile dev run --rm --no-deps my-framework-node npm test
```

### Admin — testes e build

```cmd
docker compose --profile dev run --rm --no-deps my-framework-admin-node npm run check
```

### Website — build e testes SSR

```cmd
docker compose --profile website run --rm --no-deps my-framework-website-node npm run check
```

## app:sync

Limpa os caches e aplica migrations pendentes. No CMD:

```cmd
cd /d C:\var\www\infra
docker compose exec -T -w /var/www/my-framework/backend php-fpm php artisan app:sync
```

## VPS

Na pasta infra da VPS, com `.env.foundation` de produção, Compose, Nginx e HTTPS preparados:

```bash
docker build -t my-framework-bootstrap:0.1.0 ../my-framework/scripts/bootstrap
docker run --rm -t --workdir /var/www/infra --env FOUNDATION_PROJECTS_ROOT=/var/www --mount type=bind,source=..,target=/var/www --mount type=bind,source=/var/run/docker.sock,target=/var/run/docker.sock --network infra_network my-framework-bootstrap:0.1.0 --project /var/www/my-framework --force
```
