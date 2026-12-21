# Contrato de Contacto

URL relativa: `api/contact.php`. Respuestas JSON, `Cache-Control: no-store`, sin CORS. Mismo origen, HTTPS. Cookies técnicas; no autenticación de personas.

## Obtener token

`GET api/contact.php` → `200 {"csrf":"64 caracteres hexadecimales"}`. Reutiliza token vigente de la sesión. Caducidad: 30 minutos. Un cambio de origen requiere actualizar configuración y redirigir el alias de dominio.

## Enviar

`POST api/contact.php`, `Content-Type: application/json`, `Origin` igual al origen configurado, cookie y token de la misma sesión.

```json
{"nombre":"Nombre","email":"persona@example.com","empresa":"Empresa S.A.","area":"operaciones","necesidad":"Qué necesita resolver","solucion":"reporte-automatico","privacy":"accepted-v1","website":"","csrf":"token"}
```

- `200 {"success":true}`: SMTP aceptó el mensaje o es un reintento idéntico ya aceptado en los últimos 15 minutos.
- `400`: JSON, campos u origen de conexión no válidos / HTTPS requerido.
- `403`: origen o CSRF inválido/caducado. Obtener token nuevo y reenviar explícitamente.
- `405`: método no permitido.
- `409`: token de envío consumido con otro contenido.
- `413`: cuerpo mayor de 32 KiB (Apache puede devolver su propio documento de error).
- `415`: tipo de contenido no permitido.
- `422`: validación, honeypot lleno o envío en menos de 3 segundos desde que se pidió el token. `errors` opcional con claves `nombre`, `email`, `empresa`, `area`, `necesidad`, `privacy` y mensajes públicos.

Campos: `area` debe ser una de `gerencia`, `tecnologia`, `talento`, `operaciones`, `finanzas`, `comercial`, `otra`. `solucion` es opcional (`[a-z0-9-]{1,60}`); llega desde `contacto.html?solucion=…` y un valor no válido se descarta.

## Modo demo (hackathon)

Sin `config.php` y con `CONTACT_DEMO=1` (ver `demo/iniciar-demo.sh`), el servidor usa `FileInquiryMailer`: cada consulta aceptada se guarda como una línea JSON en `private/contact/storage/consultas-demo.jsonl` en lugar de enviarse por SMTP. Solo funciona con origen `localhost`. `demo/router.php` reproduce las reglas de `.htaccess` para `php -S`. `demo/probar-bot.sh` muestra los cuatro rechazos (sin token, honeypot, demasiado rápido, límite de intentos) y `demo/ver-consultas.sh` lista o borra lo guardado.
- `429`: límite de frecuencia; cabecera `Retry-After`.
- `503`: configuración, almacenamiento o proveedor no disponibles; `requestId` de diagnóstico. No incluye detalles internos.

Ante timeout, el resultado es incierto: reintentar el mismo contenido y token en la misma sesión dentro de 15 minutos evita duplicados tras un éxito registrado. No reintentar automáticamente. El navegador nunca decide destinatario, credenciales, asunto ni remitente.

## Confirmación

`GET api/contact.php?action=receipt`: `200 {"success":true}` si hay recibo vigente en la sesión; `404 {"success":false}` en otro caso. Se consume una vez. La página de agradecimiento no debe tratar esta respuesta como prueba de entrega final del correo.

## Contratos internos

- `Inquiry::validate(array)` → objeto inmutable o errores por campo; sin efectos externos.
- `InquiryMailer::send(Inquiry): void` → retorna tras aceptación; lanza excepción ante fallo.
- `RateLimiter::allow(...)` → booleano bajo bloqueo; falla cerrado si no puede leer o persistir los contadores.
- `ContactHandler::submit(...)` → estado y cuerpo; solo actualiza recibo e idempotencia tras aceptación del adaptador.
