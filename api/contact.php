<?php
declare(strict_types=1);

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, private');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');

function respond(int $status, array $body): never
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    exit;
}

try {
    // Local test override is a SERVER environment variable, never a request parameter.
    // Producción: private/ es hermana de public_html (fuera de la web).
    // Repositorio y demo local: private/ está en la raíz, bloqueada por .htaccess y por el router de la demo.
    // En modo demo (CONTACT_DEMO=1) se usa siempre el private/ del repositorio, nunca uno de una carpeta superior.
    $bootstrap = getenv('CONTACT_BOOTSTRAP') ?: (getenv('CONTACT_DEMO') === '1' ? dirname(__DIR__) : dirname(__DIR__, 2)) . '/private/contact/bootstrap.php';
    if (!getenv('CONTACT_BOOTSTRAP') && !is_file($bootstrap)) $bootstrap = dirname(__DIR__) . '/private/contact/bootstrap.php';
    require $bootstrap;
    $config = contact_config();
    $method = $_SERVER['REQUEST_METHOD'] ?? '';
    if (!in_array($method, ['GET', 'POST'], true)) {
        header('Allow: GET, POST');
        respond(405, ['message' => 'Método no permitido.']);
    }
    $secure = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
    if (!$secure && !($config['development'] ?? false)) respond(400, ['message' => 'Se requiere una conexión HTTPS.']);
    if (isset($_SERVER['HTTP_ORIGIN']) && $_SERVER['HTTP_ORIGIN'] !== $config['origin']) respond(403, ['message' => 'Origen no permitido.']);
    if (in_array($_SERVER['HTTP_SEC_FETCH_SITE'] ?? '', ['cross-site', 'same-site'], true)) respond(403, ['message' => 'Origen no permitido.']);
    $limiter = new Site\Security\RateLimiter($config['storage'], $config['secret']);
    $address = $_SERVER['REMOTE_ADDR'] ?? 'unknown'; // Do not trust X-Forwarded-For supplied by clients.
    if (!$limiter->allow($address, 'requests', 120, 3600)) {
        header('Retry-After: 3600');
        respond(429, ['message' => 'Demasiadas solicitudes. Inténtalo más tarde.']);
    }
    session_save_path($config['storage']);
    ini_set('session.use_strict_mode', '1');
    ini_set('session.use_only_cookies', '1');
    ini_set('session.use_trans_sid', '0');
    ini_set('session.gc_maxlifetime', '1800');
    session_name('site_contact');
    session_set_cookie_params(['lifetime' => 0, 'path' => '/api/', 'secure' => $secure, 'httponly' => true, 'samesite' => 'Strict']);
    if (!session_start()) throw new RuntimeException('Session unavailable');
    if ($method === 'GET') {
        if (($_GET['action'] ?? '') === 'receipt') {
            $accepted = ($_SESSION['receipt_until'] ?? 0) >= time();
            unset($_SESSION['receipt_until']);
            respond($accepted ? 200 : 404, ['success' => $accepted]);
        }
        if (!isset($_SESSION['csrf']) || ($_SESSION['csrf_until'] ?? 0) < time()) {
            $_SESSION['csrf'] = bin2hex(random_bytes(32));
            $_SESSION['csrf_until'] = time() + 1800;
            $_SESSION['csrf_issued'] = time(); // para el tiempo mínimo antes de enviar
        }
        respond(200, ['csrf' => $_SESSION['csrf']]);
    }
    if (($_SERVER['HTTP_ORIGIN'] ?? '') !== $config['origin']) respond(403, ['message' => 'Origen no permitido.']);
    if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') respond(415, ['message' => 'Formato no permitido.']);
    if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 32768) respond(413, ['message' => 'El mensaje es demasiado extenso.']);
    $raw = file_get_contents('php://input', false, null, 0, 32769);
    if ($raw === false || strlen($raw) > 32768) respond(413, ['message' => 'El mensaje es demasiado extenso.']);
    try { $input = json_decode($raw, true, 16, JSON_THROW_ON_ERROR); }
    catch (JsonException) { respond(400, ['message' => 'Solicitud no válida.']); }
    if (!is_array($input) || array_is_list($input) || array_diff(array_keys($input), ['nombre', 'email', 'empresa', 'area', 'necesidad', 'solucion', 'privacy', 'website', 'csrf', 'tipo', 'tamano', 'rol', 'presupuesto', 'plazo'])) respond(400, ['message' => 'Solicitud no válida.']);
    if ($config['demo'] ?? false) {
        // Demo del hackathon: la consulta se guarda en un archivo privado, no se envía.
        $mailer = new Site\Contact\FileInquiryMailer($config['storage'] . '/consultas-demo.jsonl');
    } else {
        require_once dirname($bootstrap) . '/vendor/autoload.php';
        $mailer = new Site\Contact\SmtpInquiryMailer($config['smtp']);
    }
    $handler = new Site\Contact\ContactHandler($mailer, $limiter);
    [$status, $body] = $handler->submit($input, $_SESSION, $address);
    if ($status === 429) header('Retry-After: 900');
    respond($status, $body);
} catch (Throwable $error) {
    // Never log the exception message: providers may include addresses or server details.
    $id = bin2hex(random_bytes(8));
    error_log('contact_failure id=' . $id . ' type=' . get_class($error));
    respond(503, ['message' => 'No se pudo completar el envío. Inténtalo de nuevo en unos minutos.', 'requestId' => $id]);
}
