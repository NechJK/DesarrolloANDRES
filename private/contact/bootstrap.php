<?php
declare(strict_types=1);

require_once __DIR__ . '/Contact/Inquiry.php';
require_once __DIR__ . '/Contact/InquiryMailer.php';
require_once __DIR__ . '/Contact/SmtpInquiryMailer.php';
require_once __DIR__ . '/Contact/ContactHandler.php';
require_once __DIR__ . '/Security/RateLimiter.php';

function contact_config(): array
{
    $file = __DIR__ . '/config.php';
    if (!is_file($file)) throw new RuntimeException('Missing configuration');
    $config = require $file;
    if (!is_array($config) || strlen($config['secret'] ?? '') < 32) throw new RuntimeException('Invalid configuration');
    $origin = $config['origin'] ?? '';
    $parts = parse_url($origin);
    $local = in_array($parts['host'] ?? '', ['127.0.0.1', 'localhost'], true);
    if (!$parts || isset($parts['user']) || isset($parts['pass']) || isset($parts['query']) || isset($parts['fragment']) || !empty($parts['path']) || (($parts['scheme'] ?? '') !== 'https' && !(($config['development'] ?? false) && $local && ($parts['scheme'] ?? '') === 'http'))) throw new RuntimeException('Invalid origin');
    $storage = realpath($config['storage'] ?? '');
    $public = realpath($_SERVER['DOCUMENT_ROOT'] ?? '');
    if (!$storage || !is_writable($storage) || ($public && ($storage === $public || str_starts_with($storage, $public . DIRECTORY_SEPARATOR)))) throw new RuntimeException('Storage must be private');
    $smtp = $config['smtp'] ?? [];
    foreach (['host', 'username', 'password', 'from', 'to', 'encryption'] as $key) if (!is_string($smtp[$key] ?? null) || $smtp[$key] === '' || preg_match('/[\r\n\x00]/', $smtp[$key])) throw new RuntimeException('Invalid SMTP configuration');
    if (!in_array($smtp['encryption'], ['smtps', 'starttls'], true) || !in_array($smtp['port'] ?? null, [465, 587], true) || !filter_var($smtp['from'], FILTER_VALIDATE_EMAIL) || !filter_var($smtp['to'], FILTER_VALIDATE_EMAIL)) throw new RuntimeException('Invalid SMTP configuration');
    return $config;
}
