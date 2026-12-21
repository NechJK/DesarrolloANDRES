<?php
declare(strict_types=1);
namespace Site\Contact;

use Site\Security\RateLimiter;

final class ContactHandler
{
    public const MIN_SECONDS = 3;

    public function __construct(private readonly InquiryMailer $mailer, private readonly RateLimiter $limiter) {}

    /** Session lock serializes retries; successful token is consumed and retained briefly for idempotency. */
    public function submit(array $input, array &$session, string $address, ?int $now = null): array
    {
        $now ??= time();
        if (!$this->limiter->allow($address, 'submit', 5, 900, $now)) return [429, ['message' => 'Has realizado varios intentos. Espera 15 minutos antes de volver a enviar.']];
        $token = $input['csrf'] ?? null;
        if (!is_string($token) || strlen($token) !== 64) return [403, ['message' => 'La sesión del formulario caducó. Vuelve a intentarlo.']];
        $fingerprint = hash('sha256', json_encode($input, JSON_THROW_ON_ERROR));
        $previous = $session['sent'] ?? null;
        if ($previous && $previous['until'] >= $now && hash_equals($previous['token'], $token)) {
            return hash_equals($previous['fingerprint'], $fingerprint)
                ? [200, ['success' => true]] : [409, ['message' => 'Esta solicitud ya fue utilizada. Recarga el formulario.']];
        }
        if (!isset($session['csrf'], $session['csrf_until']) || $session['csrf_until'] < $now || !hash_equals($session['csrf'], $token)) {
            return [403, ['message' => 'La sesión del formulario caducó. Vuelve a intentarlo.']];
        }
        if (($input['website'] ?? '') !== '') return [422, ['message' => 'No se pudo validar el formulario.']];
        // Tiempo mínimo: nadie lee y completa el formulario en menos de 3 segundos; un bot sí.
        if ($now - (int) ($session['csrf_issued'] ?? $now) < self::MIN_SECONDS) {
            return [422, ['message' => 'Enviaste el formulario demasiado rápido. Revisa tus datos y vuelve a intentarlo.']];
        }
        [$inquiry, $errors] = Inquiry::validate($input);
        if ($errors) return [422, ['message' => 'Revisa los campos indicados.', 'errors' => $errors]];
        $this->mailer->send($inquiry);
        $session['sent'] = ['token' => $token, 'fingerprint' => $fingerprint, 'until' => $now + 900];
        $session['receipt_until'] = $now + 300;
        unset($session['csrf'], $session['csrf_until'], $session['csrf_issued']);
        return [200, ['success' => true, 'perfil' => $inquiry->profile(), 'puntaje' => $inquiry->score()]];
    }
}
