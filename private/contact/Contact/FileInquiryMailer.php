<?php
declare(strict_types=1);
namespace Site\Contact;

/**
 * Modo demo del hackathon: en lugar de enviar un correo, guarda cada consulta
 * aceptada como una línea JSON en un archivo privado (fuera de la web).
 * No se usa en producción: allí va SmtpInquiryMailer.
 */
final class FileInquiryMailer implements InquiryMailer
{
    public function __construct(private readonly string $file) {}

    public function send(Inquiry $inquiry): void
    {
        $record = [
            'recibida' => date('c'),
            'nombre' => $inquiry->name,
            'email' => $inquiry->email,
            'empresa' => $inquiry->company,
            'area' => Inquiry::AREAS[$inquiry->area],
            'solucion' => $inquiry->solution,
            'busca' => Inquiry::TIPOS[$inquiry->type],
            'tamano' => Inquiry::TAMANOS[$inquiry->size],
            'rol' => Inquiry::ROLES[$inquiry->role],
            'presupuesto' => Inquiry::PRESUPUESTOS[$inquiry->budget],
            'plazo' => Inquiry::PLAZOS[$inquiry->timing],
            'puntaje' => $inquiry->score(),
            'perfil' => $inquiry->profile(),
            'necesidad' => $inquiry->need,
            'privacidad' => 'accepted-v1',
        ];
        $line = json_encode($record, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR) . "\n";
        $handle = fopen($this->file, 'ab');
        if (!$handle) throw new \RuntimeException('Storage unavailable');
        try {
            if (!flock($handle, LOCK_EX) || fwrite($handle, $line) !== strlen($line) || !fflush($handle)) throw new \RuntimeException('Write failed');
        } finally {
            flock($handle, LOCK_UN);
            fclose($handle);
        }
        @chmod($this->file, 0600);
    }
}
