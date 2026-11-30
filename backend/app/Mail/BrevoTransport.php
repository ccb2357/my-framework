<?php

namespace App\Mail;

use Symfony\Component\Mailer\Bridge\Brevo\Transport\BrevoApiTransport;
use Symfony\Component\Mailer\Envelope;
use Symfony\Component\Mailer\Exception\TransportException;
use Symfony\Component\Mailer\SentMessage;
use Symfony\Component\Mailer\Transport\TransportInterface;
use Symfony\Component\Mime\RawMessage;
use Symfony\Contracts\HttpClient\HttpClientInterface;
use Throwable;

final class BrevoTransport implements TransportInterface
{
    private readonly BrevoApiTransport $transport;

    public function __construct(#[\SensitiveParameter] string $key, HttpClientInterface $client)
    {
        $this->transport = new BrevoApiTransport($key, $client->withOptions([
            'timeout' => 20,
            'max_duration' => 20,
            'max_redirects' => 0,
            'verify_peer' => true,
            'verify_host' => true,
        ]));
    }

    public function send(RawMessage $message, ?Envelope $envelope = null): ?SentMessage
    {
        try {
            return $this->transport->send($message, $envelope);
        } catch (Throwable) {
            // Provider bodies/debug may contain addresses, message content or credentials.
            // Do not retain the original exception, retry or switch providers here.
            throw new TransportException('mail-transport-unavailable');
        }
    }

    public function __toString(): string
    {
        return 'brevo+api://api.brevo.com';
    }
}
