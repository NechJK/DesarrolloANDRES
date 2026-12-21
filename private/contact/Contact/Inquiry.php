<?php
declare(strict_types=1);

namespace Site\Contact;

final class Inquiry
{
    public function __construct(public readonly string $name, public readonly string $email, public readonly string $message) {}

    /** @return array{0: ?self, 1: array<string, string>} */
    public static function validate(array $input): array
    {
        $errors = [];
        $values = [];
        foreach (['nombre' => 100, 'email' => 254, 'mensaje' => 5000] as $field => $limit) {
            $value = $input[$field] ?? '';
            if (!is_string($value) || !preg_match('//u', $value)) {
                $errors[$field] = 'Introduce un texto válido.';
                $value = '';
            }
            $value = trim(str_replace(["\r\n", "\r"], "\n", $value));
            $length = preg_match_all('/./us', $value);
            if ($value === '' || $length > $limit || preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', $value)) {
                $errors[$field] = "Completa este campo con un máximo de $limit caracteres.";
            }
            $values[$field] = $value;
        }
        if (str_contains($values['nombre'], "\n")) $errors['nombre'] = 'Introduce el nombre en una sola línea.';
        if (!filter_var($values['email'], FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $values['email'])) {
            $errors['email'] = 'Introduce un correo válido.';
        }
        if (($input['privacy'] ?? null) !== 'accepted-v1') $errors['privacy'] = 'Lee y acepta el aviso de privacidad para enviar la consulta.';
        return [$errors ? null : new self($values['nombre'], $values['email'], $values['mensaje']), $errors];
    }
}
