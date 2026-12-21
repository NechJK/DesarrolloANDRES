<?php
declare(strict_types=1);
namespace Site\Security;

final class RateLimiter
{
    public function __construct(private readonly string $directory, private readonly string $secret) {}

    public function allow(string $address, string $bucket, int $limit, int $window, ?int $now = null): bool
    {
        $now ??= time();
        if (!is_dir($this->directory) && !mkdir($this->directory, 0700, true) && !is_dir($this->directory)) throw new \RuntimeException('Storage unavailable');
        $handle = fopen($this->directory . '/limits.json', 'c+');
        if (!$handle) throw new \RuntimeException('Storage unavailable');
        try {
            if (!flock($handle, LOCK_EX)) throw new \RuntimeException('Lock unavailable');
            $raw = stream_get_contents($handle);
            $entries = $raw === '' ? [] : json_decode($raw, true, 512, JSON_THROW_ON_ERROR);
            if (!is_array($entries)) throw new \RuntimeException('Invalid storage');
            foreach ($entries as $key => $entry) if ($entry['expires'] <= $now) unset($entries[$key]);
            $key = hash_hmac('sha256', $bucket . ':' . $address, $this->secret);
            $entry = $entries[$key] ?? ['count' => 0, 'expires' => $now + $window];
            $allowed = $entry['count'] < $limit && (isset($entries[$key]) || count($entries) < 10000);
            if ($allowed) $entry['count']++;
            if (isset($entries[$key]) || count($entries) < 10000) $entries[$key] = $entry;
            $json = json_encode($entries, JSON_THROW_ON_ERROR);
            rewind($handle);
            if (!ftruncate($handle, 0) || fwrite($handle, $json) !== strlen($json) || !fflush($handle)) throw new \RuntimeException('Write failed');
            return $allowed;
        } finally {
            flock($handle, LOCK_UN);
            fclose($handle);
        }
    }
}
