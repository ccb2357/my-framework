<?php

namespace App\Providers;

use App\Mail\BrevoTransport;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\ServiceProvider;
use InvalidArgumentException;
use Symfony\Component\HttpClient\HttpClient;
use Symfony\Contracts\HttpClient\HttpClientInterface;

class MailServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->bind(HttpClientInterface::class, fn () => HttpClient::create());
    }

    public function boot(): void
    {
        Mail::extend('brevo', function () {
            $key = config('services.brevo.key');
            if (! is_string($key) || $key === '' || preg_match('/\s|\x00/', $key)) {
                throw new InvalidArgumentException('Configure BREVO_API_KEY válida.');
            }

            return new BrevoTransport($key, $this->app->make(HttpClientInterface::class));
        });
    }
}
