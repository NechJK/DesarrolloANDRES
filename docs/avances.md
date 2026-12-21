# Avances de la tienda y los cursos

Rama: `persona3-tienda-cursos`. Para verla: `python3 -m http.server 8090` dentro del repo y abrir `http://localhost:8090/cursos.html`.

## 21 de diciembre, avance 2

**Cursos (`cursos.html`)**
- Foto nítida de Andrés en clase, ejemplo de antes y después, y oferta de las tres cápsulas (ahora reemplazada por el pase mensual).
- Todos los botones tienen la misma animación.
- Preguntas frecuentes nuevas, también en los datos que leen buscadores e IA.

**Desarrollos (`desarrollos.html`)**
- Calculadora de horas y dinero que consume una tarea repetitiva.
- Formulario propio de dos pasos. El de Contacto sigue aparte para asesorías y consultorías.

**Bandeja (`pedidos.html`)**
- Muestra los pedidos, los ordena por puntaje y permite cambiar el estado o descargarlos para Excel.
- Es una demo: los datos quedan en el navegador de quien llenó el formulario. No está en el menú.

### Cómo se califica un pedido (100 puntos)

| Respuesta | Puntos |
|---|---|
| Papel en la decisión | hasta 25 |
| Plazo | hasta 25 |
| Presupuesto | hasta 20 |
| Horas por semana que consume la tarea | hasta 20 |
| Correo que no es personal ni temporal | 10 |

- 65 o más: llamar primero. De 40 a 64: pedir más datos. Menos de 40: responder por correo.
- Los correos temporales, los enlaces y los textos sin sentido van a "Dudosos". Nada se borra solo.

### Para que funcione en producción
- Servidor que reciba el pedido, lo guarde y avise por correo.
- Acceso con clave a la bandeja.
- Verificar el correo con un enlace antes de mostrar el pedido al equipo.

## Avance 1
- Tienda con siete casos reales, tres cápsulas, pago demo, complemento antes de pagar y recomendaciones al terminar.
- Comparación con otras plataformas en `docs/benchmark-cursos.md`.

## Avance 3: cápsulas interactivas y equipo
- Las tres cápsulas ya no son texto para leer: cada lección tiene pasos donde la persona hace algo. Se puede probar un pedido corto contra uno detallado y ver cómo cambia la respuesta, ordenar pasos, marcar errores, clasificar movimientos con totales que se actualizan, armar su propio pedido y copiarlo, y probar una app de pedidos.
- Los minutos de cada lección salen de sumar sus pasos, y los totales coinciden con la oferta: 30, 45 y 60 minutos, en 6 lecciones cada una.
- La primera lección de cada cápsula es gratis y es la que vende. Al terminarla se muestra qué viene en las otras cinco (título, minutos y qué se aprende), con el botón para comprar o el pase mensual.
- Casos: cobrar una factura (prompts), las cuentas de una panadería (contabilidad) y los pedidos de tortas de Camila (app). Los números del caso de la panadería cuadran: ingresos $1.655,00, gastos $904,80, quedan $750,20.
- Las respuestas de la IA dentro de las lecciones están escritas a mano y se indican como simulación. No hay llamadas a ninguna IA real.
- Desarrollos ahora muestra al equipo con foto: Antony, Jin Kun y Lolita. Falta que cada quien confirme el rol que quiere que aparezca.

**Dónde está cada cosa**
- `assets/js/cursos-contenido.js`: todo el texto y los pasos. Aquí se edita una lección.
- `assets/js/curso.js`: el motor que dibuja cada tipo de paso (elegir, marcar, ordenar, chat, construir, armar, clasificar, tabla, app, probar).
- `?reiniciar=1` al final de la dirección de cualquier cápsula borra las compras y el avance de la demo.

## Avance 4: pase mensual, calculadora y fotos
- **Pase mensual** (estilo Coursera): $12 una sola vez y se abren las tres cápsulas durante 30 días, sin renovación automática. Reemplaza al pack de $18. Se guarda en `ab-pase` del navegador con su fecha de vencimiento.
- **Calculadora de Desarrollos:** ya no pide el "costo de una hora". El gerente elige un perfil (Asistente $550, Analista $900, Coordinación $1.500, Gerencia $2.500) o escribe el sueldo mensual; la hora se calcula como sueldo ÷ 160. Son valores de ejemplo.
- **Imágenes:** las tarjetas de casos de Desarrollos llevan fotos del propio sitio. En Cursos se quitaron las fotos porque no se relacionaban con cada cápsula; ahí quedan las muestras de pantalla.
- La foto de Jin Kun se recortó de nuevo, sin escalar, para que no se vea borrosa.

## Avance 5: ayuda en el pago
- La página de pago muestra en qué paso va la persona (Elegiste, Pagas, Empiezas), explica cómo funciona la demo, lista lo que incluye la compra y, si el pago se rechaza, dice qué pasó y qué hacer.
- La pantalla final repite los pasos y recomienda por dónde empezar.

## Avance 6: venta cruzada con el pase y detalles
- **Venta cruzada, ahora en dos caminos.** Quien compra una cápsula suelta ve en el pago "El pase mensual de $12 abre las tres" y, al terminar, recibe recomendaciones de las otras cápsulas más el pase. Quien ya tiene el pase no necesita más cápsulas, así que al terminar se le ofrece lo que sí vende el negocio: un desarrollo a medida y las asesorías.
- El resumen del pago muestra la portada de la cápsula elegida (foto de la clase o la pantalla de ejemplo) en lugar de solo el título.
- Se quitaron las flechitas del campo de sueldo en la calculadora para que quede sobrio.

## Avance 7 · Cápsulas a prueba de fallos

- **Error corregido:** el paso "armar" mostraba `[object HTMLLabelElement]` en vez de los campos. Ahora todos los pasos usan el mismo ayudante para pintar contenido.
- **"Comprobar" ya no se queda pegado:** en elegir varias, ordenar y clasificar, al segundo intento se muestran las respuestas correctas con su motivo.
- **Lección 2 de la app ya no pide "dibujar":** ahora es "Busca inspiración": se miran ideas de apps conocidas, se eligen cuáles copiar y se arman las pantallas. Mismo criterio en contabilidad (parte de una plantilla) y prompts (adapta un prompt que ya funciona).
- **Prueba para romperlo:** recorrido de las tres cápsulas con clics al azar, textos con HTML, cantidades negativas y datos guardados dañados. Resultado: 0 errores, 0 inyecciones; las lecciones bloqueadas siguen bloqueadas.
- Duración de cada cápsula sin cambios (30, 45 y 60 min).

## Avance 8: portadas ilustradas e integración con el trabajo de la Persona 1 (rama local `integracion-demo`)

- Contabilidad y crear una app usan ahora una ilustración propia en la tarjeta de cursos y en el resumen del pago.
- Se unió la rama de la Persona 1 (formulario seguro, privacidad, plantilla) con la de la tienda: no hubo archivos en conflicto.
- Inicio: sin Google Analytics ni Google Fonts, idioma español, un solo `og:locale`, imagen con URL completa y favicon propio.
- Cursos y Desarrollos: el pie ya no muestra un correo; lleva a "Pedir una consultoría" (contacto).
- Revisado en móvil (375 px): sin desbordes horizontales y botones de al menos 40 px en tienda, pago, pedidos y las tres cápsulas.
- Pendiente: probar el lado PHP del formulario (esta máquina no tiene PHP) y decidir si esta rama se sube.

## Avance 9: filtro de leads en contacto y pruebas en Trayectoria (rama local `integracion-demo`)

- **Formulario de contacto con 5 preguntas de lista cerrada:** qué busca, tamaño, papel en la decisión, presupuesto y plazo. El servidor las valida y calcula un puntaje de 0 a 100: caliente (65 o más), tibio (35 a 64) o frío (menos de 35). Se guarda en la consulta y en `demo/ver-consultas.sh`.
- **Nadie es rechazado:** si el perfil apunta a aprender por cuenta propia (presupuesto menor a $500 y solo explorando, o busca cursos), aparece un aviso que sugiere las cápsulas desde $5, y igual puede enviar.
- **Trayectoria:** sección "Lo que cambió en las organizaciones" con los resultados medidos de Quick Wins. Las citas de empresas **no se inventan**: se agregan en `assets/js/testimonios.js` solo con autorización de quien las dijo.
- Corregido el texto cortado "IA/p>" en la biografía.
- Aviso de privacidad actualizado (versión 2.1) con los datos nuevos y el puntaje.
- **Sin probar:** el lado PHP de esto (esta máquina no tiene PHP).

## Avance 10: PHP probado, contacto conectado a Pedidos y voces de ejemplo (rama local `integracion-demo`)

- **PHP instalado y formulario probado de punta a punta.** Se encontraron y corrigieron dos fallos que habrían roto la demo: el endpoint tomaba un `private/` viejo de una carpeta superior, y rechazaba los campos nuevos por una lista de campos permitidos.
- Resultados: consulta caliente 85, tibia 55, fría 10; opción inventada rechazada; los 4 ataques de `demo/probar-bot.sh` bloqueados (sin token, honeypot, menos de 3 s, más de 5 intentos).
- **El contacto llega a Pedidos:** al enviarse, la consulta también se guarda en la bandeja con el puntaje del servidor ("Llamar primero", "Pedir más datos" o "Responder por correo").
- **Trayectoria rediseñada:** franja de cifras de Quick Wins y selector por sector con una voz de ejemplo. Cada voz lleva la etiqueta "Ejemplo ilustrativo · no es una cita real" y cargos genéricos; no se atribuyen frases a empresas reales.
- **Menú de arriba** con Desarrollos y Cursos en las 7 páginas del sitio. Las voces de Trayectoria usan el nombre de cada empresa cliente (Nowsa, Biomar, La Chilenita, GEM Ecuador, UEES) pero son **textos de demostración** con etiqueta visible; deben reemplazarse por opiniones aprobadas antes de publicar.
- **Testimonios como marcas flotantes** (sin logos inventados), con título "Testimonios" y aviso visible de demostración. Se restauró `fundacion_imagen .webp`, que faltaba en el repositorio.
- **Formulario de contacto en 3 pasos** (Usted → Su proyecto → Su consulta): cada paso cabe en pantalla, valida solo lo suyo, tiene barra de progreso y la columna izquierda explica "qué sigue". Se arregló el casillero de privacidad, que se veía como una barra vacía, y el aviso de "no pudimos conectar" ya no sale en rojo alarmante cuando el servidor no está disponible.
- **Testimonios**: logotipos en gris con monograma que toman el color de la marca al pasar el puntero (o al estar seleccionados). Si se consigue el archivo real de un logo, basta poner `logo: 'ruta'` en `assets/js/testimonios.js`.
- **Logos reales de los clientes** (Nowsa, Biomar, La Chilenita, GEM, UEES) tomados de sus sitios o buscadores, en gris y a color al pasar el puntero. Son marcas de terceros: confirmar con cada empresa antes de publicar.
- **Equipo y método en Desarrollos** rediseñados con estilo editorial (líneas finas, retratos pequeños, pasos en una fila).
- **Testimonios que a veces no salían**: al llegar a Trayectoria desde el menú (Barba) los scripts del final de la página no se ejecutan; ahora `initVoices()` los carga y pinta siempre.
- **Mapa del sitio** en el pie del inicio con todas las páginas.
- Pendiente: titular del inicio, JSON-LD de Anthony, autor de los commits de Lolita, subir la rama, repo público o privado.

## Pendiente
- Enlazar `desarrollos.html` y `cursos.html` en el menú de las demás páginas.
- Confirmar el rol de cada integrante del equipo (hoy dice "Equipo de desarrollo").
- Precios ficticios y textos de las lecciones: los debe revisar Andrés.

## Menú completo en todas las páginas
- Desarrollos, Cursos y Blog salen en el menú superior y lateral de todas las páginas con menú, incluidas las tres de servicio y los artículos del blog.
- Los 7 enlaces caben en una línea desde 1000 px; por debajo queda el botón "Menu".
- El logo del inicio lleva a la portada de la demo, ya no a la web publicada.
- La pantalla de gracias quedó solo con el texto y el ✓.
