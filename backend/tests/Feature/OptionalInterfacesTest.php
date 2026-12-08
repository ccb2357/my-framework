<?php

namespace Tests\Feature;

use Tests\TestCase;

class OptionalInterfacesTest extends TestCase
{
    public function test_disabled_interfaces_cannot_reuse_backend_authentication_or_public_content(): void
    {
        config([
            'app.url' => 'http://app.project.localhost',
            'foundation.website_url' => 'http://website.project.localhost',
            'foundation.admin_url' => 'http://admin.project.localhost',
            'foundation.admin_origins' => ['admin.project.localhost'],
            'foundation.pwa_enabled' => false,
            'foundation.website_enabled' => true,
            'foundation.admin_enabled' => false,
        ]);
        $this->getJson('http://app.project.localhost/api/v1/auth/me')->assertForbidden();
        $this->getJson('http://website.project.localhost/api/v1/auth/me')->assertUnauthorized();
        $this->getJson('http://admin.project.localhost/api/v1/admin/auth/me')->assertForbidden();
        config(['foundation.website_enabled' => false]);
        $this->getJson('http://website.project.localhost/api/v1/auth/me')->assertForbidden();
        $this->getJson('http://website.project.localhost/api/v1/website/content')->assertForbidden();
        config(['foundation.pwa_enabled' => true, 'foundation.admin_enabled' => true]);
        $this->getJson('http://app.project.localhost/api/v1/auth/me')->assertUnauthorized();
        $this->getJson('http://admin.project.localhost/api/v1/admin/auth/me')->assertUnauthorized();
    }
}
