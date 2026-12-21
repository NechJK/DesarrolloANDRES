<?php
// Router para la demo local con el servidor integrado de PHP:
//   CONTACT_DEMO=1 php -S localhost:8000 demo/router.php
// Hace lo mismo que .htaccess en el hosting (que php -S no lee):
// bloquea carpetas internas y archivos sensibles, y envía las cabeceras de seguridad.
declare(strict_types=1);

$path = rawurldecode(parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/');
$root = dirname(__DIR__);

$blocked =
    preg_match('#^/(?:private|server|docs|demo|scripts|tests|dist|node_modules|vendor)(?:/|$)#i', $path)
    || preg_match('#(?:^|/)\.(?!well-known(?:/|$))#', $path)
    || preg_match('#\.(?:docx?|xlsx?|pptx?|bak|sql|log|md|py|sh|lock|ini|env|zip|tar|gz|jsonl)$|~$#i', $path)
    || (str_starts_with($path, '/api/') && $path !== '/api/contact.php');

// Mismas cabeceras que .htaccess (sin HSTS ni redirección a HTTPS: la demo es http://localhost).
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');
header('X-Frame-Options: DENY');
header('Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()');
header("Content-Security-Policy: default-src 'self'; script-src 'self' 'sha256-wcsMpfTi/4XIYAyCnQ5PQKadovZGrVwJNxKAy3Jas6Q='; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; media-src 'self' blob:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'");

if ($blocked) {
    http_response_code(403);
    header('Content-Type: text/plain; charset=utf-8');
    echo "Acceso denegado.\n";
    return true;
}

if ($path === '/' || $path === '') $path = '/index.html';
$file = realpath($root . $path);
if ($file === false || !str_starts_with($file, $root . DIRECTORY_SEPARATOR) || !is_file($file)) {
    http_response_code(404);
    header('Content-Type: text/plain; charset=utf-8');
    echo "No encontrado.\n";
    return true;
}

if (str_ends_with($file, '.php')) {
    // Solo api/contact.php llega hasta aquí.
    $_SERVER['SCRIPT_FILENAME'] = $file;
    $_SERVER['SCRIPT_NAME'] = $path;
    chdir(dirname($file));
    require $file;
    return true;
}

if (preg_match('/\.(?:html|php)$/', $file)) header('Cache-Control: no-store');
$types = [
    'html' => 'text/html; charset=utf-8', 'css' => 'text/css; charset=utf-8', 'js' => 'text/javascript; charset=utf-8',
    'json' => 'application/json', 'svg' => 'image/svg+xml', 'webp' => 'image/webp', 'png' => 'image/png',
    'jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg', 'gif' => 'image/gif', 'ico' => 'image/x-icon',
    'otf' => 'font/otf', 'woff' => 'font/woff', 'woff2' => 'font/woff2', 'ttf' => 'font/ttf',
    'mp4' => 'video/mp4', 'webm' => 'video/webm', 'pdf' => 'application/pdf', 'txt' => 'text/plain; charset=utf-8',
    'xml' => 'application/xml',
];
$ext = strtolower(pathinfo($file, PATHINFO_EXTENSION));
header('Content-Type: ' . ($types[$ext] ?? 'application/octet-stream'));
header('Content-Length: ' . filesize($file));
readfile($file);
return true;
