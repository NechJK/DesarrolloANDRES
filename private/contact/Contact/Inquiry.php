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

    /** Preguntas de filtro: listas cerradas con su valor para el puntaje del lead. */
    public const TIPOS = ['capacitacion' => 'Capacitación para mi equipo', 'asesoria' => 'Asesoría estratégica en IA', 'desarrollo' => 'Un desarrollo a medida', 'curso' => 'Aprender yo mismo (cursos)', 'otro' => 'Otra cosa'];
    public const TAMANOS = ['1-10' => '1 a 10 personas', '11-50' => '11 a 50 personas', '51-200' => '51 a 200 personas', '200+' => 'Más de 200 personas'];
    public const ROLES = ['decide' => 'Decido yo o con mi equipo directivo', 'recomienda' => 'Recomiendo a quien decide', 'investiga' => 'Estoy investigando por mi cuenta'];
    public const PRESUPUESTOS = ['menos-500' => 'Menos de $500', '500-2000' => '$500 a $2.000', '2000-10000' => '$2.000 a $10.000', 'mas-10000' => 'Más de $10.000', 'no-se' => 'Aún no lo sé'];
    public const PLAZOS = ['este-mes' => 'Este mes', '1-3-meses' => 'En 1 a 3 meses', 'mas-3-meses' => 'En más de 3 meses', 'explorando' => 'Solo estoy explorando'];

    private const PUNTOS = [
        'rol' => ['decide' => 25, 'recomienda' => 15, 'investiga' => 5],
        'presupuesto' => ['mas-10000' => 25, '2000-10000' => 20, '500-2000' => 10, 'no-se' => 5, 'menos-500' => 0],
        'plazo' => ['este-mes' => 20, '1-3-meses' => 15, 'mas-3-meses' => 5, 'explorando' => 0],
        'tamano' => ['200+' => 15, '51-200' => 15, '11-50' => 10, '1-10' => 5],
    ];

    public function __construct(
        public readonly string $name,
        public readonly string $email,
        public readonly string $company,
        public readonly string $area,
        public readonly string $need,
        public readonly string $solution,
        public readonly string $type = 'otro',
        public readonly string $size = '1-10',
        public readonly string $role = 'investiga',
        public readonly string $budget = 'no-se',
        public readonly string $timing = 'explorando',
    ) {}

    /** Puntaje 0 a 100 según rol, presupuesto, plazo, tamaño y detalle de la necesidad. */
    public function score(): int
    {
        $points = self::PUNTOS['rol'][$this->role] + self::PUNTOS['presupuesto'][$this->budget]
            + self::PUNTOS['plazo'][$this->timing] + self::PUNTOS['tamano'][$this->size];
        $length = (int) preg_match_all('/./us', $this->need);
        $points += $length >= 80 ? 10 : ($length >= 30 ? 5 : 0);
        return min(100, $points);
    }

    /** caliente: contactar primero; tibio: responder; frio: orientar a los cursos. */
    public function profile(): string
    {
        $score = $this->score();
        return $score >= 65 ? 'caliente' : ($score >= 35 ? 'tibio' : 'frio');
    }

    /** Texto plano para el correo o el archivo de la demo. */
    public function summary(): string
    {
        $solution = $this->solution === '' ? '—' : $this->solution;
        $extra = 'Busca: ' . self::TIPOS[$this->type] . "\nTamaño: " . self::TAMANOS[$this->size]
            . "\nRol en la decisión: " . self::ROLES[$this->role] . "\nPresupuesto: " . self::PRESUPUESTOS[$this->budget]
            . "\nPlazo: " . self::PLAZOS[$this->timing] . "\nPuntaje del lead: {$this->score()}/100 ({$this->profile()})\n";
        return $extra . "\nNombre: {$this->name}\nCorreo: {$this->email}\nEmpresa: {$this->company}\n"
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
        $choices = ['tipo' => self::TIPOS, 'tamano' => self::TAMANOS, 'rol' => self::ROLES, 'presupuesto' => self::PRESUPUESTOS, 'plazo' => self::PLAZOS];
        foreach ($choices as $field => $options) {
            $choice = $input[$field] ?? '';
            if (!is_string($choice) || !array_key_exists($choice, $options)) $errors[$field] = 'Elige una opción de la lista.';
            $values[$field] = is_string($choice) ? $choice : '';
        }
        // Identificador opcional que llega desde la tienda (contacto.html?solucion=...).
        $solution = $input['solucion'] ?? '';
        if (!is_string($solution) || ($solution !== '' && !preg_match('/^[a-z0-9-]{1,60}$/', $solution))) $solution = '';
        if (($input['privacy'] ?? null) !== 'accepted-v1') $errors['privacy'] = 'Lee y acepta el aviso de privacidad para enviar la consulta.';
        if ($errors) return [null, $errors];
        return [new self($values['nombre'], $values['email'], $values['empresa'], $area, $values['necesidad'], $solution, $values['tipo'], $values['tamano'], $values['rol'], $values['presupuesto'], $values['plazo']), []];
    }
}
