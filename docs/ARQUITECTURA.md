# Arquitectura y protección de datos

## Alcance

Sitio corporativo estático con un único módulo dinámico de Contacto. Un despliegue en el mismo dominio, sin base de datos, cuentas de usuario, panel administrativo ni microservicios. PHP se utiliza solamente para los controles y el correo del formulario: las páginas siguen siendo HTML. Requiere PHP 8.2 o superior compatible con la versión instalada de PHPMailer, OpenSSL, Composer y HTTPS.

## Secciones del sitio

| Sección | Archivos | Función y conexiones |
| --- | --- | --- |
| Institucional | `index.html`, `trayectoria.html` | Presentación y experiencia. Enlazan a Oferta y Contacto. No procesan datos del visitante. |
| Oferta | `servicios.html`, `asesorias.html` | Información comercial y llamadas a contacto. |
| Contacto | `contacto.html`, `assets/js/modules/contact/form.js` | Campos, aceptación y errores accesibles. Solicita un token a la API y envía solo los campos permitidos al mismo dominio. |
| Confirmación | `gracias.html`, `assets/js/modules/contact/thanks.js` | Consulta un recibo temporal en la sesión del servidor. Sin recibo no declara éxito. La confirmación es de aceptación SMTP, no de entrega en la bandeja. |
| Privacidad | `privacidad.html`, `assets/css/privacy.css` | Finalidad, proveedores técnicos, almacenamiento y canal de solicitudes. Enlazada desde todas las páginas principales. |
| Presentación compartida | `assets/js/reference_index_new.js`, `premium_animations.js`, CSS y vendor | Conserva navegación Barba, scroll y animaciones. El inicializador existente delega Contacto a `SiteContact.init()`. El módulo evita duplicar listeners en el mismo formulario. |

La separación aplicada extrae Contacto del script general. El resto de animaciones sigue en sus archivos existentes para limitar regresiones visuales: no se ha convertido todo el frontend en un sistema nuevo de componentes.

## Módulo del servidor

```text
contacto.html → form.js → GET api/contact.php → sesión + token CSRF
                         POST api/contact.php
                           → límites de origen/tamaño/tipo
                           → RateLimiter (IP derivada con HMAC)
                           → ContactHandler (CSRF, reintentos y honeypot)
                           → Inquiry (validación y aceptación)
                           → InquiryMailer (contrato)
                           → SmtpInquiryMailer → proveedor SMTP cifrado
                         respuesta aceptada → gracias.html
                           → GET api/contact.php?action=receipt
```

`api/contact.php` es la única entrada HTTP del backend. `server/bootstrap.php` carga las clases y verifica configuración. `Inquiry` no conoce HTTP ni SMTP. `ContactHandler` depende del contrato de correo y del limitador; el adaptador implementa SMTP con PHPMailer y verificación TLS predeterminada. No se implementa un protocolo SMTP propio. Las credenciales, destinatario y remitente nunca vienen del navegador.

## Datos y controles

- Solo se admiten nombre (100 caracteres), correo (254), mensaje (5000), aceptación versionada, honeypot y token. Rechazo de campos extra, arrays, UTF-8 inválido, controles e inyección de cabeceras.
- JSON máximo de 32 KiB. No se admiten adjuntos ni HTML en el correo. El texto se transmite como texto plano, no se inserta en la página mediante `innerHTML`.
- Sesión de formulario: cookie de sesión `HttpOnly`, `Secure` en producción, `SameSite=Strict`, restringida a `/api/`; token CSRF aleatorio que caduca a los 30 minutos.
- Origen exacto configurado, rechazo de solicitudes de otros sitios y sin CORS abierto. HTTPS obligatorio; no se confía en cabeceras de proxy suministradas por el cliente.
- Por IP: 120 solicitudes API/hora y 5 intentos POST/15 minutos. Estado bajo bloqueo de archivo. Una clave HMAC evita guardar la IP literal. La clave privada no debe compartirse. Es seudonimización, no anonimización garantizada.
- El token se consume tras aceptación SMTP. Repetir el mismo envío en la misma sesión durante 15 minutos devuelve éxito sin reenviarlo; cambiar datos con el token consumido devuelve conflicto. No garantiza entrega exactamente una vez si el proceso muere después de la aceptación SMTP y antes de guardar la sesión. Una respuesta SMTP ambigua tampoco permite asegurar entrega.
- Recibo de confirmación de 5 minutos, consumido al consultarlo. No es un comprobante de identidad ni un recibo legal.
- No se almacenan consultas en archivos ni base de datos. Los mensajes quedan en el buzón del proveedor de correo y sus respaldos; su acceso, retención y eliminación deben configurarse allí.
- Los logs de la aplicación solo registran identificador aleatorio y tipo de fallo. Los logs propios del hosting pueden contener IP y URL: configurar retención y accesos desde el panel.
- Google Analytics y Google Fonts retirados; tipografía local. Se conservan recursos locales y enlaces externos voluntarios. Preferencia de vista: cookie funcional de 14 días `SameSite=Lax`, `Secure` en HTTPS. El retorno usa sessionStorage sin contenido del formulario.

## Frontera pública

`scripts/build.py` construye una distribución por lista permitida. Solo las páginas especificadas, API y extensiones de recursos publicables llegan a `dist/public_html`. El DOCX original se conserva en el workspace, pero nunca entra en ese paquete. El backend, dependencias y configuración deben vivir en `dist/private/contact`, hermano de `public_html`.

`.htaccess` desactiva listado, fuerza HTTPS, bloquea carpetas internas y documentos ofimáticos, añade CSP, anti-iframe, no-sniff y políticas de referente/permisos. Los hashes CSP autorizan únicamente los scripts inline actuales. Los estilos inline siguen permitidos por las animaciones GSAP; los scripts inline arbitrarios, `eval` y conexiones a otros dominios no están permitidos. Regenerar los hashes tras cambiar cualquier script inline.

## Límites y tareas operativas

No hay autenticación de visitantes porque todo el contenido es público. Los controles del formulario no prueban identidad y no sustituyen un sistema anti-DDoS. El limitador de archivos sirve para un único servidor; varios nodos requerirían un almacén común. No protege frente a malware o administradores comprometidos del hosting. Usar MFA para hosting y correo, permisos mínimos y actualizaciones.

El aviso describe el comportamiento implementado, no certifica cumplimiento legal. Antes de publicar, el responsable debe confirmar su identificación, datos de contacto, proveedores, conservación del buzón y condiciones aplicables. No se ha realizado una auditoría legal ni del hosting real.
