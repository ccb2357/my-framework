<?php

namespace Tests\Feature;

use App\Models\Administrator;
use App\Models\User;
use App\Support\ClientValidation;
use Illuminate\Auth\Passwords\PasswordBroker;
use Illuminate\Auth\Passwords\TokenRepositoryInterface;
use Illuminate\Contracts\Auth\UserProvider;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Password;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Component\HttpClient\MockHttpClient;
use Symfony\Component\HttpClient\Response\MockResponse;
use Symfony\Contracts\HttpClient\HttpClientInterface;
use Tests\TestCase;

class PasswordRecoveryMailTest extends TestCase
{
    private const TOKEN = 'private-reset-token-for-mocked-repository';

    protected function setUp(): void
    {
        parent::setUp();
        config([
            'app.url' => 'http://app.project.localhost',
            'foundation.website_url' => 'http://project.localhost',
            'foundation.admin_url' => 'http://admin.project.localhost',
            'foundation.admin_origins' => ['admin.project.localhost'],
            'sanctum.stateful' => ['app.project.localhost', 'project.localhost', 'admin.project.localhost'],
            'foundation.recovery_enabled' => true,
            'mail.default' => 'brevo',
            'services.brevo.key' => 'PRIVATE-BREVO-KEY',
            'mail.from' => ['address' => 'sender@example.test', 'name' => 'My Framework'],
        ]);
    }

    public static function interfaces(): array
    {
        return [['client'], ['website'], ['admin']];
    }

    private function origin(string $area): string
    {
        return match ($area) {
            'admin' => 'http://admin.project.localhost',
            'website' => 'http://project.localhost',
            default => 'http://app.project.localhost',
        };
    }

    private function endpoint(string $area): string
    {
        return $this->origin($area).($area === 'admin' ? '/api/v1/admin/auth/' : '/api/v1/auth/').'forgot-password';
    }

    private function broker(string $area, bool $known = true, bool $throttled = false): void
    {
        $account = $area === 'admin' ? new Administrator(['email' => 'same@example.test']) : new User(['email' => 'same@example.test']);
        $account->id = $area === 'admin' ? 1 : 2;
        $users = \Mockery::mock(UserProvider::class);
        $users->shouldReceive('retrieveByCredentials')->once()->with(['email' => 'same@example.test'])->andReturn($known ? $account : null);
        $tokens = \Mockery::mock(TokenRepositoryInterface::class);
        if ($known) {
            $tokens->shouldReceive('recentlyCreatedToken')->once()->with($account)->andReturn($throttled);
        }
        if ($known && ! $throttled) {
            $tokens->shouldReceive('create')->once()->with($account)->andReturn(self::TOKEN);
        } else {
            $tokens->shouldNotReceive('create');
        }
        // Keep the real broker, notification, template and Laravel mailer; only persistence and HTTP are simulated.
        Password::shouldReceive('broker')->once()->with($area === 'admin' ? 'administrators' : 'clients')->andReturn(new PasswordBroker($tokens, $users, timeboxDuration: 0));
    }

    #[DataProvider('interfaces')]
    public function test_recovery_reaches_brevo_with_the_right_account_and_origin(string $area): void
    {
        $requests = 0;
        $this->app->instance(HttpClientInterface::class, new MockHttpClient(function ($method, $url, $options) use ($area, &$requests) {
            $requests++;
            $this->assertSame('POST', $method);
            $this->assertSame('https://api.brevo.com/v3/smtp/email', $url);
            $this->assertContains('api-key: PRIVATE-BREVO-KEY', $options['headers']);
            $body = json_decode($options['body'], true, flags: JSON_THROW_ON_ERROR);
            $this->assertSame([['email' => 'same@example.test']], $body['to']);
            $this->assertSame('sender@example.test', $body['sender']['email']);
            $html = html_entity_decode($body['htmlContent']);
            $this->assertStringContainsString($this->origin($area).'/redefinir-senha/#token='.self::TOKEN.'&email=same%40example.test', $html);
            $this->assertSame($area === 'admin', str_contains($body['subject'], ' · Admin'));

            return new MockResponse('{"messageId":"test-reset-message"}', ['http_code' => 201]);
        }));
        $this->broker($area);
        Log::spy();
        $response = $this->postJson($this->endpoint($area), ['email' => ' SAME@EXAMPLE.TEST ', 'role' => 'admin'], ['Origin' => $this->origin($area)])->assertOk();
        $response->assertExactJson(['message' => ClientValidation::messages()['recoverySent']])->assertDontSee(self::TOKEN)->assertDontSee('PRIVATE-BREVO-KEY');
        $this->assertStringContainsString('no-store', $response->headers->get('Cache-Control'));
        $this->assertSame(1, $requests);
        Log::shouldNotHaveReceived('warning');
        $this->assertGuest('web');
        $this->assertGuest('admin');
    }

    #[DataProvider('interfaces')]
    public function test_unknown_accounts_and_broker_throttle_do_not_send_or_reveal_the_reason(string $area): void
    {
        $requests = 0;
        $this->app->instance(HttpClientInterface::class, new MockHttpClient(function () use (&$requests) {
            $requests++;

            return new MockResponse('{"messageId":"unexpected"}', ['http_code' => 201]);
        }));
        $this->broker($area, known: false);
        $unknown = $this->postJson($this->endpoint($area), ['email' => 'same@example.test'])->assertOk();
        $this->broker($area, throttled: true);
        $throttled = $this->postJson($this->endpoint($area), ['email' => 'same@example.test'])->assertOk();
        $this->assertSame($unknown->json(), $throttled->json());
        $this->assertSame(0, $requests);
    }

    public static function deliveryFailures(): array
    {
        $cases = [];
        foreach (['client', 'website', 'admin'] as $area) {
            foreach ([401, 429, 500, 'timeout'] as $failure) {
                $cases[$area.'-'.$failure] = [$area, $failure];
            }
        }

        return $cases;
    }

    #[DataProvider('deliveryFailures')]
    public function test_brevo_failure_keeps_generic_response_and_private_diagnostic(string $area, int|string $failure): void
    {
        $requests = 0;
        $this->app->instance(HttpClientInterface::class, new MockHttpClient(function () use ($failure, &$requests) {
            $requests++;
            if ($failure === 'timeout') {
                return new MockResponse((function () {
                    yield '';
                })());
            }

            return new MockResponse('{"message":"PRIVATE-BREVO-KEY same@example.test private-reset-token-for-mocked-repository"}', ['http_code' => $failure]);
        }));
        $this->broker($area);
        Log::shouldReceive('warning')->once()->with('password-recovery-mail-unavailable', ['area' => $area === 'admin' ? 'admin' : 'client']);
        $response = $this->postJson($this->endpoint($area), ['email' => 'same@example.test'])->assertOk();
        $response->assertExactJson(['message' => ClientValidation::messages()['recoverySent']])->assertDontSee('PRIVATE')->assertDontSee(self::TOKEN)->assertDontSee('same@example.test');
        $this->assertSame(1, $requests);
    }

    public function test_disabled_or_unapproved_mailer_never_looks_up_accounts_or_falls_back(): void
    {
        Password::shouldReceive('broker')->never();
        foreach ([['brevo', false], ['array', true], ['log', true], ['failover', true]] as [$mailer, $enabled]) {
            config(['mail.default' => $mailer, 'foundation.recovery_enabled' => $enabled]);
            $this->postJson($this->endpoint('client'), ['email' => 'same@example.test'])->assertOk();
        }
    }
}
