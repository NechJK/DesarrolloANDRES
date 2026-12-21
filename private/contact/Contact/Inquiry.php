<?php
declare(strict_types=1);

namespace Site\Contact;

final class Inquiry
{
    /** Áreas que ofrece el formulario. Cualquier otro valor se rechaza. */
    public const AREAS = [
        'gerencia' => 'Gerencia general',
        'tecnologia' => 'Tecnología o innovación',
        'talento' => 'Recursos humanos',
        'operaciones' => 'Operaciones',
        'finanzas' => 'Finanzas y contabilidad',
        'comercial' => 'Comercial y marketing',
        'otra' => 'Otra área',
    ];

    public function __construct(
        public readonly string $name,
        public readonly string $email,
        public readonly string $company,
        public readonly string $area,
        public readonly string $need,
        public readonly string $solution,
    ) {}

    /** Texto plano para el correo o el archivo de la demo. */
    public function summary(): string
    {
        $solution = $this->solution === '' ? '—' : $this->solution;
        return "Nombre: {$this->name}\nCorreo: {$this->email}\nEmpresa: {$this->company}\n"
            . 'Área: ' . self::AREAS[$this->area] . "\nSolución de interés: {$solution}\n\nNecesidad:\n{$this->need}\n\nAviso de privacidad: accepted-v1";
    }

    /** @return array{0: ?self, 1: array<string, string>} */
    public static function validate(array $input): array
    {
        $errors = [];
        $values = [];
        foreach (['nombre' => 100, 'email' => 254, 'empresa' => 150, 'necesidad' => 5000] as $field => $limit) {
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
        foreach (['nombre' => 'el nombre', 'empresa' => 'la empresa'] as $field => $label) {
            if (str_contains($values[$field], "\n")) $errors[$field] = "Escribe $label en una sola línea.";
        }
        if (!filter_var($values['email'], FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $values['email'])) {
            $errors['email'] = 'Introduce un correo válido.';
        }
        $area = $input['area'] ?? '';
        if (!is_string($area) || !array_key_exists($area, self::AREAS)) $errors['area'] = 'Elige el área de la lista.';
        // Identificador opcional que llega desde la tienda (contacto.html?solucion=...).
        $solution = $input['solucion'] ?? '';
        if (!is_string($solution) || ($solution !== '' && !preg_match('/^[a-z0-9-]{1,60}$/', $solution))) $solution = '';
        if (($input['privacy'] ?? null) !== 'accepted-v1') $errors['privacy'] = 'Lee y acepta el aviso de privacidad para enviar la consulta.';
        if ($errors) return [null, $errors];
        return [new self($values['nombre'], $values['email'], $values['empresa'], $area, $values['necesidad'], $solution), []];
    }
}
