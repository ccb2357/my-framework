<?php

namespace Tests\Feature;

use App\Mail\BrevoTransport;
use Illuminate\Mail\Transport\ArrayTransport;
use Illuminate\Support\Facades\Mail;
use InvalidArgumentException;
use Symfony\Component\HttpClient\MockHttpClient;
use Symfony\Component\HttpClient\Response\MockResponse;
use Symfony\Component\Mailer\Exception\TransportException;
use Symfony\Component\Mailer\Transport\Smtp\EsmtpTransport;
use Symfony\Contracts\HttpClient\HttpClientInterface;
use Tests\TestCase;

class MailTransportTest extends TestCase
{
    private function configureBrevo(MockHttpClient $client): void
    {
        $this->app->instance(HttpClientInterface::class, $client);
        config(['mail.default' => 'brevo', 'services.brevo.key' => 'PRIVATE-API-KEY', 'mail.from' => ['address' => 'sender@example.test', 'name' => 'My Framework']]);
        Mail::purge('brevo');
    }

    private function sendMessage(): void
    {
        Mail::raw('PRIVATE-MESSAGE', fn ($message) => $message->to('recipient@example.test')->subject('Transport test'));
    }

    public function test_brevo_uses_fixed_https_endpoint_sender_and_bounded_tls_transport(): void
    {
        $requests = 0;
        $client = new MockHttpClient(function ($method, $url, $options) use (&$requests) {
            $requests++;
            $this->assertSame('POST', $method);
            $this->assertSame('https://api.brevo.com/v3/smtp/email', $url);
            $this->assertContains('api-key: PRIVATE-API-KEY', $options['headers']);
            $this->assertEquals(20, $options['timeout']);
            $this->assertEquals(20, $options['max_duration']);
            $this->assertSame(0, $options['max_redirects']);
            $this->assertTrue($options['verify_peer']);
            $this->assertTrue($options['verify_host']);
            $body = json_decode($options['body'], true, flags: JSON_THROW_ON_ERROR);
            $this->assertSame(['email' => 'sender@example.test', 'name' => 'My Framework'], $body['sender']);
            $this->assertSame([['email' => 'recipient@example.test']], $body['to']);
            $this->assertSame('PRIVATE-MESSAGE', $body['textContent']);

            return new MockResponse('{"messageId":"test-message-id"}', ['http_code' => 201]);
        });
        $this->configureBrevo($client);
        $transport = Mail::mailer()->getSymfonyTransport();
        $this->assertInstanceOf(BrevoTransport::class, $transport);
        $this->assertSame('brevo+api://api.brevo.com', (string) $transport);
        $this->sendMessage();
        $this->assertSame(1, $requests);
    }

    public function test_provider_errors_redirects_and_timeouts_are_controlled_without_retry_or_fallback(): void
    {
        foreach ([401, 429, 500, 302, 'timeout'] as $failure) {
            $requests = 0;
            $client = new MockHttpClient(function () use ($failure, &$requests) {
                $requests++;
                if ($failure === 'timeout') {
                    return new MockResponse((function () {
                        yield '';
                    })());
                }

                return new MockResponse('{"message":"PRIVATE-API-KEY PRIVATE-MESSAGE recipient@example.test"}', ['http_code' => $failure, 'response_headers' => ['Location: https://example.test/']]);
            });
            $this->configureBrevo($client);
            try {
                $this->sendMessage();
                $this->fail('Expected controlled transport failure.');
            } catch (TransportException $error) {
                $this->assertSame('mail-transport-unavailable', $error->getMessage());
                $this->assertNull($error->getPrevious());
                $this->assertSame('', $error->getDebug());
            }
            $this->assertSame(1, $requests);
        }
    }

    public function test_missing_api_key_fails_before_any_request_without_printing_configuration(): void
    {
        $client = new MockHttpClient([]);
        $this->configureBrevo($client);
        config(['services.brevo.key' => '']);
        try {
            $this->sendMessage();
            $this->fail('Expected missing configuration failure.');
        } catch (InvalidArgumentException $error) {
            $this->assertSame('Configure BREVO_API_KEY válida.', $error->getMessage());
        }
        $this->assertSame(0, $client->getRequestsCount());
    }

    public function test_array_and_smtp_remain_available_without_brevo_credentials_or_requests(): void
    {
        $client = new MockHttpClient([]);
        $this->app->instance(HttpClientInterface::class, $client);
        config(['services.brevo.key' => '', 'mail.default' => 'array', 'mail.from.address' => 'sender@example.test']);
        $this->assertInstanceOf(ArrayTransport::class, Mail::mailer()->getSymfonyTransport());
        $this->sendMessage();
        config(['mail.default' => 'smtp', 'mail.mailers.smtp.host' => 'smtp.example.test', 'mail.mailers.smtp.port' => 587]);
        $this->assertInstanceOf(EsmtpTransport::class, Mail::mailer()->getSymfonyTransport());
        $this->assertSame(0, $client->getRequestsCount());
    }
}
