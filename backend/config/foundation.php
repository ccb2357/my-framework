<?php

return [
    'pwa_enabled' => (bool) env('PWA_ENABLED', true),
    'admin_enabled' => (bool) env('ADMIN_ENABLED', true),
    'website_enabled' => (bool) env('WEBSITE_ENABLED', true),
    'website_url' => env('WEBSITE_URL'),
    'client_session_domain' => env('CLIENT_SESSION_DOMAIN'),
    'client_session_cookie' => env('CLIENT_SESSION_COOKIE'),
    'recovery_enabled' => (bool) env('RECOVERY_ENABLED', false),
    'admin_url' => env('ADMIN_URL'),
    'admin_origins' => array_values(array_filter(explode(',', (string) env('ADMIN_STATEFUL_DOMAINS', '')))),
    'main_database' => env('FOUNDATION_MAIN_DATABASE'),
    'test_database' => env('FOUNDATION_TEST_DATABASE'),
    'environment' => env('FOUNDATION_ENV'),
];
