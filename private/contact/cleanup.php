<?php
// CLI only. Deploy beside bootstrap.php, never under public_html.
declare(strict_types=1);
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
require __DIR__ . '/bootstrap.php';
$config = contact_config();
$storage = $config['storage'];
$handle = fopen($storage . '/limits.json', 'c+');
if (!$handle) exit(1);
try {
    if (!flock($handle, LOCK_EX)) exit(1);
    $raw = stream_get_contents($handle);
    $entries = $raw === '' ? [] : json_decode($raw, true, 512, JSON_THROW_ON_ERROR);
    foreach ($entries as $key => $entry) if ($entry['expires'] <= time()) unset($entries[$key]);
    $json = json_encode($entries, JSON_THROW_ON_ERROR);
    rewind($handle);
    if (!ftruncate($handle, 0) || fwrite($handle, $json) !== strlen($json) || !fflush($handle)) exit(1);
} finally { flock($handle, LOCK_UN); fclose($handle); }
// Session files older than 30 minutes contain only technical state, never inquiry content.
foreach (glob($storage . '/sess_*') ?: [] as $file) {
    $session = fopen($file, 'r+');
    if (!$session) continue;
    if (flock($session, LOCK_EX | LOCK_NB)) {
        clearstatcache(true, $file);
        if (filemtime($file) < time() - 1800) unlink($file);
        flock($session, LOCK_UN);
    }
    fclose($session);
}
