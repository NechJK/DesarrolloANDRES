<?php
// Copy to config.php INSIDE the private/contact directory, never into public_html.
return [
    'origin' => 'https://andresbarriga.com', // Exact origin, no trailing slash. Redirect www at hosting level.
    'development' => false,
    'secret' => '', // Generate: php -r 'echo bin2hex(random_bytes(32)), PHP_EOL;'
    'storage' => __DIR__ . '/storage', // Create with permissions 0700, outside public_html.
    'smtp' => [
        'host' => '', // Value supplied by your mail provider.
        'port' => 465,
        'encryption' => 'smtps', // Or starttls with port 587; certificate verification stays enabled.
        'username' => '',
        'password' => '',
        'from' => 'consultoria@andresbarriga.com',
        'to' => 'consultoria@andresbarriga.com',
    ],
];
