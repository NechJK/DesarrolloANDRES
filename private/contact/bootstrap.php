<?php
declare(strict_types=1);

require_once __DIR__ . '/Contact/Inquiry.php';
require_once __DIR__ . '/Contact/InquiryMailer.php';
require_once __DIR__ . '/Contact/SmtpInquiryMailer.php';
require_once __DIR__ . '/Contact/FileInquiryMailer.php';
require_once __DIR__ . '/Contact/ContactHandler.php';
require_once __DIR__ . '/Security/RateLimiter.php';

/**
 * Configuración de la demo del hackathon. Solo se activa si no existe config.php
 * y el servidor arranca con CONTACT_DEMO=1 (ver demo/iniciar-demo.sh). Guarda las
 * consultas en storage/consultas-demo.jsonl en lugar de enviarlas por correo.
 */
function contact_demo_config(): array
{
    $storage = __DIR__ . '/storage';
    if (!is_dir($storage) && !mkdir($storage, 0700, true) && !is_dir($storage)) throw new RuntimeException('Storage unavailable');
    $secretFile = $storage . '/.demo-secret';
    if (!is_file($secretFile)) {
        file_put_contents($secretFile, bin2hex(random_bytes(32)), LOCK_EX);
        @chmod($secretFile, 0600);
    }
    return [
        'origin' => getenv('CONTACT_ORIGIN') ?: 'http://localhost:8000',
        'development' => true,
        'demo' => true,
        'secret' => trim((string) file_get_contents($secretFile)),
        'storage' => $storage,
    ];
}

function contact_config(): array
{
    $file = __DIR__ . '/config.php';
    if (is_file($file)) $config = require $file;
    elseif (getenv('CONTACT_DEMO') === '1') $config = contact_demo_config();
    else throw new RuntimeException('Missing configuration');
    if (!is_array($config) || strlen($config['secret'] ?? '') < 32) throw new RuntimeException('Invalid configuration');
    $demo = (bool) ($config['demo'] ?? false);
    $origin = $config['origin'] ?? '';
    $parts = parse_url($origin);
    $local = in_array($parts['host'] ?? '', ['127.0.0.1', 'localhost'], true);
    if (!$parts || isset($parts['user']) || isset($parts['pass']) || isset($parts['query']) || isset($parts['fragment']) || !empty($parts['path']) || (($parts['scheme'] ?? '') !== 'https' && !(($config['development'] ?? false) && $local && ($parts['scheme'] ?? '') === 'http'))) throw new RuntimeException('Invalid origin');
    // La demo solo corre en la propia laptop.
    if ($demo && !$local) throw new RuntimeException('Demo mode is local only');
    $storage = realpath($config['storage'] ?? '');
    $public = realpath($_SERVER['DOCUMENT_ROOT'] ?? '');
    $insidePublic = $public && ($storage === $public || str_starts_with((string) $storage, $public . DIRECTORY_SEPARATOR));
    // En la demo la carpeta private/ vive dentro del repositorio; demo/router.php la bloquea.
    if (!$storage || !is_writable($storage) || ($insidePublic && !$demo)) throw new RuntimeException('Storage must be private');
    if ($demo) return $config;
    $smtp = $config['smtp'] ?? [];
    foreach (['host', 'username', 'password', 'from', 'to', 'encryption'] as $key) if (!is_string($smtp[$key] ?? null) || $smtp[$key] === '' || preg_match('/[\r\n\x00]/', $smtp[$key])) throw new RuntimeException('Invalid SMTP configuration');
    if (!in_array($smtp['encryption'], ['smtps', 'starttls'], true) || !in_array($smtp['port'] ?? null, [465, 587], true) || !filter_var($smtp['from'], FILTER_VALIDATE_EMAIL) || !filter_var($smtp['to'], FILTER_VALIDATE_EMAIL)) throw new RuntimeException('Invalid SMTP configuration');
    return $config;
}
