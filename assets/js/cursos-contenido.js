// Contenido de las cápsulas. Cada paso dura "m" minutos; los minutos de la lección y de la cápsula salen de la suma.
// Tipos de paso: leer, elegir, multi, ordenar, chat, construir, armar, clasificar, tabla, app, probar.
(function () {
  var o = function (t, ok, why) { return { t: t, ok: !!ok, why: why || '' }; };
  var tabla = function (filas) {
    return '<table class="td-mini"><tbody>' + filas.map(function (f, i) {
      var tag = i === 0 ? 'th' : 'td';
      return '<tr>' + f.map(function (c) { return '<' + tag + '>' + c + '</' + tag + '>'; }).join('') + '</tr>';
    }).join('') + '</tbody></table>';
  };

  // Movimientos de noviembre de Marta, que vende pan y pasteles.
  var MOV = [
    ['03 nov', 'Venta de mostrador, semana 1', 420.00, 'Ingreso'],
    ['04 nov', 'Harina y levadura (Molinos)', 118.50, 'Gasto'],
    ['07 nov', 'Arriendo del local', 350.00, 'Gasto'],
    ['10 nov', 'Pedido de 40 pasteles (colegio)', 280.00, 'Ingreso'],
    ['12 nov', 'Luz y agua', 64.20, 'Gasto'],
    ['14 nov', 'Venta de mostrador, semana 2', 395.00, 'Ingreso'],
    ['15 nov', 'Sueldo del ayudante', 220.00, 'Gasto'],
    ['18 nov', 'Cajas y bolsas', 37.80, 'Gasto'],
    ['21 nov', 'Venta de mostrador, semana 3', 410.00, 'Ingreso'],
    ['24 nov', 'Mantequilla y huevos', 92.30, 'Gasto'],
    ['27 nov', 'Catering de cumpleaños', 150.00, 'Ingreso'],
    ['28 nov', 'Gas', 22.00, 'Gasto']
  ];

  window.AB_CONTENIDO = {

    // ------------------------------------------------------------------ PROMPTS (30 min)
    prompt: { lecciones: [
      { t: 'La misma IA, dos pedidos', resumen: 'Ves por qué la IA responde bien o mal, con un caso real.', pasos: [
        { tipo: 'chat', m: 2, intro: 'Marta debe cobrar la factura de noviembre a una clienta de años. Prueba dos formas de pedirle ayuda a la IA y compara.', pedidos: [
          { titulo: 'Pedido corto', texto: 'Hazme un correo para un cliente.', respuesta: '<p><strong>Asunto:</strong> Información importante</p><p>Estimado cliente:</p><p>Espero que se encuentre bien. Me comunico con usted para tratar un tema importante. Quedo atento a su respuesta.</p><p>Saludos cordiales,<br>[Tu nombre]</p>', nota: 'No dice de qué trata, ni cuánto, ni para cuándo. Tendrías que reescribirlo.' },
          { titulo: 'Pedido con detalles', texto: 'Escribe un correo a María, clienta desde hace años, que debe la factura de noviembre ($340). Tono cordial. Máximo 80 palabras. Propón pagar el viernes 8 o el martes 12.', respuesta: '<p><strong>Asunto:</strong> Factura de noviembre</p><p>Hola, María: espero que estés bien. Te escribo por la factura de noviembre ($340), que sigue pendiente. Valoramos mucho trabajar contigo desde hace años. ¿Te queda mejor pagarla el viernes 8 o el martes 12? Si ya la pagaste, avísame y lo reviso.</p><p>Un abrazo,<br>[Tu nombre]</p>', nota: 'Está listo para revisar y enviar. Ella sabe qué pagar y cuándo.' }
        ] },
        { tipo: 'elegir', m: 1, p: '¿Qué hizo que el segundo correo sirviera?', ops: [
          o('Usé palabras más difíciles.', 0, 'Las palabras difíciles no ayudan. Lo que ayuda es la información.'),
          o('Le dije para quién era, qué pasó y cómo lo quería.', 1, 'Eso es. La IA no adivina: con más datos tuyos, inventa menos.'),
          o('Era más largo y la IA se esforzó más.', 0, 'Largo no es lo mismo que claro. Hay pedidos largos y confusos.')
        ] },
        { tipo: 'construir', m: 1, intro: 'Ahora arma tú el pedido. Parte de una frase corta y suma piezas.', base: 'Escribe un correo de cobro.', meta: 4,
          piezas: [
            { etiqueta: 'Para quién', texto: 'Es para María, clienta desde hace años.' },
            { etiqueta: 'Qué pasó', texto: 'Debe la factura de noviembre, $340.' },
            { etiqueta: 'Tono', texto: 'Tono cordial.' },
            { etiqueta: 'Largo', texto: 'Máximo 80 palabras.' },
            { etiqueta: 'Qué pides', texto: 'Propón pagar el viernes 8 o el martes 12.' }
          ],
          niveles: [
            { desde: 0, html: '<p>Estimado cliente: me comunico para tratar un tema pendiente. Quedo atento.</p>' },
            { desde: 2, html: '<p>Hola, María: te escribo por la factura pendiente. ¿Podemos ponernos de acuerdo para el pago?</p>' },
            { desde: 4, html: '<p>Hola, María: te escribo por la factura de noviembre ($340), que sigue pendiente. ¿Te queda mejor pagarla el viernes 8 o el martes 12?</p>' }
          ] },
        { tipo: 'armar', m: 1, intro: 'Ahora uno tuyo. Elige una tarea real del trabajo, o pulsa "Usar un ejemplo".', min: 3,
          campos: [
            { id: 'objetivo', label: 'Qué quieres que haga la IA', ph: 'Resume este informe…', ej: 'Resume este informe de ventas en cinco puntos.' },
            { id: 'contexto', label: 'Para quién y en qué situación', ph: 'Es para mi jefe, que lo lee en el celular…', ej: 'Es para mi jefe, que lo lee en el celular antes de una reunión.' },
            { id: 'formato', label: 'Cómo lo quieres', ph: 'Lista corta, máximo 80 palabras…', ej: 'Lista corta con viñetas, máximo 80 palabras.' }
          ] }
      ] },
      { t: 'Un solo objetivo', resumen: 'Aprendes a pedir una cosa por vez, para que cada respuesta salga completa.', pasos: [
        { tipo: 'leer', m: 1, titulo: 'Una tarea por pedido', html: '<p>Cuando juntas cinco tareas en un mensaje, la IA hace un poco de cada una y ninguna bien.</p><p>La regla es simple: <strong>un pedido, un resultado.</strong> Si necesitas más, los encadenas.</p>' },
        { tipo: 'elegir', m: 1, p: '¿Cuál de estos pedidos tiene un solo objetivo?', ops: [
          o('Resume este contrato, dime si es riesgoso, redacta la respuesta y hazme una presentación.', 0, 'Son cuatro tareas en una.'),
          o('Ayúdame con el contrato.', 0, 'Es tan vago que la IA no sabe por dónde empezar.'),
          o('Resume este contrato en cinco puntos.', 1, 'Una tarea, un resultado que puedes revisar.')
        ] },
        { tipo: 'ordenar', m: 2, p: 'Un pedido enredado: "Limpia mi lista de clientes, calcula cuánto compró cada uno y escribe un correo para los mejores". Ordénalo en pedidos separados.', items: [
          'Limpia los clientes duplicados de esta lista.',
          'Calcula cuánto compró cada cliente.',
          'Escribe un correo para los cinco que más compraron.'
        ], porque: 'Primero datos limpios, luego las cifras, y al final el mensaje que usa esas cifras.' },
        { tipo: 'elegir', m: 1, p: 'La IA te devolvió algo a medias porque pediste demasiado. ¿Qué haces?', ops: [
          o('Repito el mismo pedido, pero más fuerte.', 0, 'Más fuerza no arregla un pedido demasiado grande.'),
          o('Lo divido y pido una parte por mensaje.', 1, 'Así revisas cada parte y corriges a tiempo.'),
          o('Cambio de herramienta.', 0, 'El problema sigue: es el pedido, no la herramienta.')
        ] }
      ] },
      { t: 'El contexto que falta', resumen: 'Aprendes qué datos darle y cuáles nunca pegar.', pasos: [
        { tipo: 'leer', m: 1, titulo: 'La IA no sabe quién eres', html: '<p>No conoce tu negocio, a tu cliente ni lo que pasó ayer. Todo lo que sabe de ti es lo que escribes.</p><p>Tres datos casi siempre ayudan: <strong>para quién</strong> es, <strong>qué situación</strong> hay y <strong>qué ya intentaste</strong>.</p>' },
        { tipo: 'chat', m: 2, intro: 'Una cafetería pequeña quiere una publicación para Instagram. Compara.', pedidos: [
          { titulo: 'Sin contexto', texto: 'Escribe una publicación para Instagram sobre mi cafetería.', respuesta: '<p>☕ ¡Descubre el sabor del mejor café! Ven a visitarnos y disfruta de un momento especial. ¡Te esperamos! #café #sabor</p>', nota: 'Sirve para cualquier cafetería del mundo. No vende nada en particular.' },
          { titulo: 'Con contexto', texto: 'Escribe una publicación para Instagram de Café Marea, una cafetería pequeña en Guayaquil. Sus clientes son universitarios que estudian por la tarde. Este jueves lanzamos un combo de café frío y brownie por $4. Tono cercano, sin exagerar.', respuesta: '<p>Jueves de estudio ☕ Café frío + brownie por $4, de 3 a 7 pm. Trae tus apuntes, nosotros ponemos el enchufe.</p><p>#CaféMarea #Guayaquil</p>', nota: 'Habla con su público y da una razón concreta para ir este jueves.' }
        ] },
        { tipo: 'multi', m: 1, p: 'Vas a pedirle a la IA que resuma la queja de un cliente. Marca lo que NO debes pegar.', ops: [
          o('La cédula del cliente', 1, 'Es un dato personal que no necesita para resumir.'),
          o('El texto de la queja, sin nombres', 0, 'Es justo lo que necesita.'),
          o('El número de su tarjeta', 1, 'Nunca pegues datos de pagos.'),
          o('El tipo de producto que compró', 0, 'Da contexto sin exponer a nadie.'),
          o('La dirección completa de su casa', 1, 'Con "zona norte" alcanza.')
        ] },
        { tipo: 'armar', m: 1, intro: 'Agrega contexto a un pedido tuyo. Si no tienes uno a mano, usa el ejemplo.', min: 3,
          campos: [
            { id: 'objetivo', label: 'Qué quieres', ph: 'Escribe una publicación para Instagram…', ej: 'Escribe una publicación para Instagram sobre nuestro combo del jueves.' },
            { id: 'publico', label: 'Para quién', ph: 'Universitarios que estudian por la tarde…', ej: 'Universitarios que estudian por la tarde.' },
            { id: 'situacion', label: 'Qué situación hay', ph: 'Lanzamos un combo por $4 este jueves…', ej: 'Lanzamos un combo de café frío y brownie por $4 este jueves.' }
          ] }
      ] },
      { t: 'Formato y límites', resumen: 'Aprendes a pedir la forma, el largo y lo que la IA no debe hacer.', pasos: [
        { tipo: 'leer', m: 1, titulo: 'Dile cómo lo quieres', html: '<p>Si no dices el formato, la IA elige uno, y casi siempre es largo.</p><p>Pide tres cosas: la <strong>forma</strong> (lista, tabla, correo), el <strong>largo</strong> y el <strong>tono</strong>.</p>' },
        { tipo: 'construir', m: 2, intro: 'Explica qué es un presupuesto mensual. Suma piezas y mira cómo cambia la respuesta.', base: 'Explícame qué es un presupuesto mensual.', meta: 3,
          piezas: [
            { etiqueta: 'Forma', texto: 'Respóndeme con tres viñetas.' },
            { etiqueta: 'Largo', texto: 'Máximo 60 palabras.' },
            { etiqueta: 'Ejemplo', texto: 'Usa el ejemplo de una panadería.' },
            { etiqueta: 'Tono', texto: 'Con palabras simples, sin términos técnicos.' }
          ],
          niveles: [
            { desde: 0, html: '<p>Un presupuesto mensual es una herramienta de planificación financiera que permite estimar los ingresos y gastos esperados durante un período de treinta días, con el fin de asignar recursos de manera eficiente, controlar el gasto, identificar desviaciones y alcanzar objetivos económicos a corto, mediano y largo plazo…</p><p class="td-apagado">(sigue durante varios párrafos)</p>' },
            { desde: 2, html: '<ul><li>Es el plan de cuánto entra y cuánto sale cada mes.</li><li>Sirve para decidir antes de gastar, no después.</li><li>Se compara con lo real para corregir.</li></ul>' },
            { desde: 4, html: '<ul><li>Es anotar cuánto esperas vender y gastar este mes.</li><li>En una panadería: harina $300, arriendo $350, ventas $1.600.</li><li>Al final comparas y ajustas.</li></ul>' }
          ] },
        { tipo: 'elegir', m: 1, p: 'Vas a pegar el resultado en un chat de WhatsApp. ¿Qué formato pides?', ops: [
          o('Una tabla.', 0, 'En WhatsApp las tablas se desarman.'),
          o('Un ensayo de varios párrafos.', 0, 'Nadie lo lee en un chat.'),
          o('Una lista corta con viñetas.', 1, 'Se lee bien en el celular y se pega sin problemas.')
        ] },
        { tipo: 'multi', m: 1, p: '¿Cuáles son buenos límites para un pedido?', ops: [
          o('Máximo 80 palabras.', 1, 'Evita respuestas interminables.'),
          o('Si no sabes un dato, dilo en lugar de inventarlo.', 1, 'Es el límite que más te protege.'),
          o('Sé creativo con todo.', 0, 'Sin límites, la IA rellena con lo que sea.'),
          o('Usa solo la información que te pegué.', 1, 'Evita que mezcle datos de otros lados.')
        ] }
      ] },
      { t: 'Revisa y ajusta', resumen: 'Aprendes a detectar lo que la IA inventa y a corregirlo con un mensaje corto.', pasos: [
        { tipo: 'leer', m: 1, titulo: 'La IA a veces inventa', html: '<p>Escribe con seguridad aunque se equivoque. Revisa siempre nombres, cifras, fechas y citas.</p><p>Después ajusta con un mensaje corto: qué cambiar y qué dejar igual.</p>' },
        { tipo: 'multi', m: 2, p: 'La IA escribió: "Tu competidor, Café Luna, abrió en 2019 y factura $1,2 millones al año. El 87% de los clientes prefiere pagar con tarjeta." ¿Qué revisarías antes de usarlo?', ops: [
          o('La fecha de apertura', 1, 'Los años y las fechas son de las cosas que más se inventan.'),
          o('La cifra de facturación', 1, 'Una cifra sin fuente no sirve para decidir.'),
          o('El 87% de clientes', 1, 'Pide la fuente. Si no hay, no lo uses.'),
          o('La ortografía', 0, 'Importa, pero no es lo que te hace tomar una mala decisión.')
        ] },
        { tipo: 'elegir', m: 1, p: 'El correo quedó bien, pero largo. ¿Qué mensaje mandas?', ops: [
          o('Hazlo mejor.', 0, 'No dice qué mejorar.'),
          o('Empieza de nuevo.', 0, 'Pierdes lo que ya estaba bien.'),
          o('Déjalo en 60 palabras y mantén el saludo y las dos fechas.', 1, 'Dice qué cambiar y qué conservar.')
        ] },
        { tipo: 'ordenar', m: 1, p: 'Ordena tu rutina de revisión.', items: [
          'Leer la respuesta completa.',
          'Marcar cifras, nombres y fechas.',
          'Verificar lo marcado en una fuente.',
          'Pedir los ajustes.'
        ], porque: 'Primero lees todo, después verificas lo que podría estar inventado y solo entonces ajustas.' }
      ] },
      { t: 'Arma tu propio prompt', resumen: 'Juntas las cuatro piezas en un pedido tuyo, listo para copiar.', pasos: [
        { tipo: 'leer', m: 1, titulo: 'Junta las cuatro piezas', html: '<p>No empieces de cero: adapta un prompt que ya funcione, como los ejemplos de las guías de los proveedores de IA o las bibliotecas de prompts. Cambia los datos por los tuyos.</p><p><strong>Objetivo</strong>, <strong>contexto</strong>, <strong>formato</strong> y <strong>límites</strong>.</p><p>Hazlo con una tarea que repites en tu trabajo. Al final lo copias y lo pruebas en tu IA.</p>' },
        { tipo: 'armar', m: 3, guarda: true, intro: 'Llena las cuatro piezas. Pulsa "Usar un ejemplo" si quieres ver uno completo.', min: 4,
          campos: [
            { id: 'objetivo', label: 'Objetivo', ph: 'Qué quieres que haga la IA', ej: 'Escribe un correo para cobrar una factura vencida.' },
            { id: 'contexto', label: 'Contexto', ph: 'Para quién y qué pasó', ej: 'Es para una clienta de años que debe $340 de noviembre.' },
            { id: 'formato', label: 'Formato', ph: 'Cómo lo quieres', ej: 'Correo de tres frases, tono cordial.' },
            { id: 'limites', label: 'Límites', ph: 'Qué no debe hacer', ej: 'Máximo 80 palabras. No inventes fechas ni montos.' }
          ] },
        { tipo: 'elegir', m: 1, p: 'Pegaste tu prompt y la respuesta no te convenció. ¿Qué haces primero?', ops: [
          o('Pido lo mismo diez veces hasta que salga bien.', 0, 'Es lo más lento y no enseña nada.'),
          o('Reviso qué pieza faltó o quedó vaga y la corrijo.', 1, 'Casi siempre falta contexto o un límite. Ajustarlo es más rápido que insistir.'),
          o('Lo borro todo.', 0, 'Ya tenías cuatro piezas; probablemente solo una falla.')
        ] }
      ] }
    ] },

    // ------------------------------------------------------------------ CONTABILIDAD (45 min)
    contabilidad: { lecciones: [
      { t: 'Tu mes en una tabla', resumen: 'Ves cuánto te quedó este mes y cómo la IA lo ordena en segundos.', pasos: [
        { tipo: 'leer', m: 1, titulo: 'El cuaderno de Marta', html: '<p>Marta vende pan y pasteles. Anota todo en un cuaderno y este mes quiere saber una sola cosa: <strong>¿cuánto le quedó?</strong></p><p>Sus 12 movimientos de noviembre ya están pasados en limpio. Ayúdala.</p>' },
        { tipo: 'clasificar', m: 3, p: 'Marca cada movimiento como ingreso o gasto. Los totales se actualizan solos.', opciones: ['Ingreso', 'Gasto'], balance: true,
          filas: MOV.map(function (f) { return { fecha: f[0], detalle: f[1], valor: f[2], resp: f[3] }; }) },
        { tipo: 'chat', m: 2, intro: 'Ahora pídele a la IA lo mismo con la lista pegada.', pedidos: [
          { titulo: 'Pedido corto', texto: 'Dime cuánto gané este mes.', respuesta: '<p>Para ayudarte necesito tus datos. ¿Puedes compartir tus ingresos y gastos del mes?</p>', nota: 'Sin los datos, la IA no puede hacer nada.' },
          { titulo: 'Pedido con la lista', texto: 'Aquí van mis 12 movimientos de noviembre (fecha, detalle, valor). Sepáralos en ingresos y gastos, súmalos y dime cuánto me quedó. Preséntalo en una tabla.', respuesta: tabla([['Concepto', 'Total'], ['Ingresos (5)', '$1.655,00'], ['Gastos (7)', '$904,80'], ['<strong>Te quedó</strong>', '<strong>$750,20</strong>']]) + '<p>El gasto más grande fue el arriendo ($350,00).</p>', nota: 'Es el mismo resultado que sacaste a mano, en segundos.' }
        ] },
        { tipo: 'elegir', m: 1, p: 'La IA dijo que quedaron $750,20. ¿Qué haces antes de confiar?', ops: [
          o('Nada: la IA no se equivoca con números.', 0, 'Puede equivocarse, sobre todo con listas largas.'),
          o('Comparo con mi saldo del banco y reviso una suma a mano.', 1, 'Una comprobación corta te da seguridad. Lo verás en la lección 5.'),
          o('Le pido que lo repita hasta que cambie.', 0, 'Si cambia, no sabes cuál es la correcta.')
        ] }
      ] },
      { t: 'Parte de una plantilla', resumen: 'Tomas como base un registro que ya funciona, eliges las columnas y evitas los errores que confunden a la IA.', pasos: [
        { tipo: 'leer', m: 1, titulo: 'No inventes la tabla', html: '<p>Los libros de ingresos y gastos que usan los negocios pequeños tienen casi siempre las mismas columnas. Busca una plantilla de hoja de cálculo y adáptala en lugar de empezar de cero.</p><p>Una tabla ordenada tiene una fila por cada movimiento y siempre las mismas columnas.</p><p>Es lo que permite que la IA, o una fórmula, la lea sin confundirse.</p>' },
        { tipo: 'tabla', m: 3, intro: 'Elige las columnas de la tabla de Marta. Mira cómo se arma.', min: 5,
          cols: [
            { t: 'Fecha', esencial: 1, v: ['03/11', '04/11', '07/11'], why: 'Para ordenar y filtrar por mes.' },
            { t: 'Tipo', esencial: 1, v: ['Ingreso', 'Gasto', 'Gasto'], why: 'Separa lo que entra de lo que sale.' },
            { t: 'Valor', esencial: 1, v: ['420,00', '118,50', '350,00'], why: 'La cifra, sola.' },
            { t: 'Categoría', rec: 1, v: ['Ventas', 'Insumos', 'Arriendo'], why: 'Te dice en qué se va el dinero.' },
            { t: 'Detalle', rec: 1, v: ['Mostrador s. 1', 'Harina', 'Local'], why: 'Para recordar de qué fue.' },
            { t: 'Estado', rec: 1, v: ['Pagado', 'Pagado', 'Pagado'], why: 'Pagado o pendiente de cobrar.' },
            { t: 'Color de la fila', evita: 1, v: ['🟩', '🟥', '🟥'], why: 'La IA y las fórmulas no leen colores.' },
            { t: 'Foto del recibo', evita: 1, v: ['📷', '📷', '📷'], why: 'Guárdala en una carpeta aparte.' }
          ] },
        { tipo: 'multi', m: 2, p: '¿Qué errores vuelven difícil una tabla para la IA?', ops: [
          o('Celdas combinadas', 1, 'Rompen las filas y las columnas.'),
          o('Fechas escritas de varias formas ("3/11", "ayer", "tres de noviembre")', 1, 'Las fórmulas no las reconocen como fechas.'),
          o('Una fila por movimiento', 0, 'Es justo lo correcto.'),
          o('Valores con texto ("$20 aprox.")', 1, 'No se pueden sumar.'),
          o('Los nombres de columnas en la primera fila', 0, 'Es lo correcto: así la IA sabe qué es cada columna.')
        ] },
        { tipo: 'elegir', m: 1, p: '¿Cómo escribes un valor?', ops: [
          o('$118,50 aprox.', 0, 'El símbolo y el "aprox." impiden sumarlo.'),
          o('Ciento dieciocho con cincuenta', 0, 'No se puede sumar.'),
          o('118,50, solo el número', 1, 'Una columna, un tipo de dato.')
        ] },
        { tipo: 'ordenar', m: 1, p: 'Ordena cómo preparas tu tabla.', items: [
          'Reúne las facturas, recibos y transferencias del mes.',
          'Escribe una fila por movimiento.',
          'Revisa fechas y valores.',
          'Pega la tabla en la IA.'
        ], porque: 'Primero reúnes, luego ordenas, revisas y recién entonces se la das a la IA.' }
      ] },
      { t: 'Pídele a la IA que la construya', resumen: 'Pides la hoja de cálculo y entiendes las fórmulas que te devuelve.', pasos: [
        { tipo: 'construir', m: 3, intro: 'Arma el pedido para que la IA cree la hoja de Marta.', base: 'Crea una hoja de cálculo para mi panadería.', meta: 4,
          piezas: [
            { etiqueta: 'Columnas', texto: 'Con las columnas fecha, tipo, categoría, detalle, valor y estado.' },
            { etiqueta: 'Resumen', texto: 'Agrega una hoja de resumen por mes.' },
            { etiqueta: 'Fórmulas', texto: 'Dame las fórmulas ya escritas.' },
            { etiqueta: 'Pasos', texto: 'Explícame los pasos uno por uno, soy principiante.' },
            { etiqueta: 'Herramienta', texto: 'Uso Google Sheets.' }
          ],
          niveles: [
            { desde: 0, html: '<p>Claro. ¿Qué datos quieres registrar? ¿Con qué programa trabajas? Dime más y la armo.</p>' },
            { desde: 2, html: '<p>Aquí tienes una hoja con esas columnas. Cópiala a tu programa y llénala. Si quieres totales, dime cómo los necesitas.</p>' },
            { desde: 4, html: '<ol><li>Abre una hoja nueva y escribe en la fila 1: Fecha, Tipo, Categoría, Detalle, Valor, Estado.</li><li>Crea una segunda hoja llamada Resumen.</li><li>En Resumen, escribe esta fórmula para los ingresos: <code>=SUMAR.SI(Datos!B:B; "Ingreso"; Datos!E:E)</code></li><li>Repite con "Gasto".</li></ol>' }
          ] },
        { tipo: 'leer', m: 1, titulo: 'Cómo leer la fórmula', html: '<p><code>=SUMAR.SI(B:B; "Gasto"; E:E)</code> significa: <em>mira la columna B, y donde diga "Gasto", suma lo de la columna E</em>.</p><p>Según el idioma de tu hoja, el separador es <code>;</code> o <code>,</code>. Si da error, prueba con el otro.</p>' },
        { tipo: 'elegir', m: 2, p: 'Quieres sumar solo los gastos. ¿Qué fórmula usas?', ops: [
          o('=SUMA(E:E)', 0, 'Suma todo: ingresos y gastos juntos.'),
          o('=CONTAR(B:B)', 0, 'Cuenta filas; no suma valores.'),
          o('=SUMAR.SI(B:B; "Gasto"; E:E)', 1, 'Suma el valor solo donde el tipo dice Gasto.')
        ] },
        { tipo: 'multi', m: 1, p: 'Pegaste la fórmula y da error. ¿Qué revisas?', ops: [
          o('Que las columnas sean las de tu hoja (B y E)', 1, 'Un rango equivocado es la causa más común.'),
          o('Que el separador sea ; o , según tu idioma', 1, 'Prueba con el otro.'),
          o('Que "Gasto" esté escrito igual que en tu tabla', 1, 'Una tilde o un espacio extra bastan para fallar.'),
          o('Que el computador esté enchufado', 0, 'No es la causa.')
        ] },
        { tipo: 'elegir', m: 1, p: 'Tu hoja ya funciona. ¿Cuál es el siguiente pedido?', ops: [
          o('Hazla más bonita.', 0, 'Es menos útil que un buen resumen.'),
          o('Agrega una hoja de resumen con el total por categoría.', 1, 'Pasas de datos sueltos a información que puedes usar.'),
          o('Bórrala y empieza de nuevo.', 0, 'Ya funciona; no hace falta.')
        ] }
      ] },
      { t: 'Clasifica tus movimientos', resumen: 'Pones categorías con ayuda de la IA y proteges los datos de tus clientes.', pasos: [
        { tipo: 'leer', m: 1, titulo: 'Pocas categorías, claras', html: '<p>Con 6 a 8 categorías basta. Más categorías complican y no te enseñan nada nuevo.</p><p>Dale tu lista de categorías a la IA y pídele que marque como <em>"revisar"</em> lo que no esté claro.</p>' },
        { tipo: 'clasificar', m: 4, p: 'La IA te devolvió gastos sin categoría. Clasifícalos con las categorías de Marta.', opciones: ['Insumos', 'Arriendo', 'Servicios', 'Sueldos', 'Empaque'],
          filas: [
            { fecha: '04 nov', detalle: 'Harina y levadura (Molinos)', valor: 118.50, resp: 'Insumos' },
            { fecha: '07 nov', detalle: 'Arriendo del local', valor: 350.00, resp: 'Arriendo' },
            { fecha: '12 nov', detalle: 'Luz y agua', valor: 64.20, resp: 'Servicios' },
            { fecha: '15 nov', detalle: 'Sueldo del ayudante', valor: 220.00, resp: 'Sueldos' },
            { fecha: '18 nov', detalle: 'Cajas y bolsas', valor: 37.80, resp: 'Empaque' },
            { fecha: '24 nov', detalle: 'Mantequilla y huevos', valor: 92.30, resp: 'Insumos' },
            { fecha: '28 nov', detalle: 'Gas', valor: 22.00, resp: ['Servicios', 'Insumos'], nota: 'Las dos sirven. Lo importante es elegir una y mantenerla.' }
          ] },
        { tipo: 'multi', m: 2, p: 'Antes de pegar tu lista en la IA, ¿qué borras?', ops: [
          o('Números de cuenta', 1, 'Nunca los compartas.'),
          o('Nombres y cédulas de clientes', 1, 'Con "Cliente 1" alcanza.'),
          o('El valor de cada movimiento', 0, 'Lo necesita para sumar.'),
          o('Las fechas', 0, 'Las necesita para ordenar por mes.')
        ] },
        { tipo: 'elegir', m: 1, p: 'La IA clasificó "Pago a Juan" como Sueldos, pero era el arriendo. ¿Qué haces?', ops: [
          o('Lo corrijo y le aviso cómo se llama esa categoría para el resto.', 1, 'Corriges una vez y mejoras todo lo que sigue.'),
          o('Lo dejo así: la diferencia es pequeña.', 0, 'Un error pequeño hoy es un resumen equivocado mañana.'),
          o('Dejo de usar IA.', 0, 'Un error se corrige; para eso revisas.')
        ] }
      ] },
      { t: 'Lee tu resumen del mes', resumen: 'Interpretas el resumen, lo comparas con el banco y haces buenas preguntas.', pasos: [
        { tipo: 'leer', m: 1, titulo: 'Gastos de noviembre', html: '<div class="td-barras" role="img" aria-label="Gastos por categoría: Arriendo 350, Sueldos 220, Insumos 210,80, Servicios 86,20, Empaque 37,80">' + [['Arriendo', '$350,00', 100], ['Sueldos', '$220,00', 62.9], ['Insumos', '$210,80', 60.2], ['Servicios', '$86,20', 24.6], ['Empaque', '$37,80', 10.8]].map(function (b) { return '<div><span>' + b[0] + '</span><i style="width:' + b[2] + '%"></i><b>' + b[1] + '</b></div>'; }).join('') + '</div><p>Total: <strong>$904,80</strong>.</p>' },
        { tipo: 'elegir', m: 1, p: '¿Qué categoría pesa más?', ops: [
          o('Insumos', 0, 'Suman $210,80.'),
          o('Arriendo', 1, 'Con $350,00 es el gasto más grande.'),
          o('Servicios', 0, 'Es de los más pequeños.')
        ] },
        { tipo: 'elegir', m: 1, p: '¿Qué parte de los gastos son los sueldos?', ops: [
          o('Más de la mitad', 0, '$220 de $904,80 no llega a la mitad.'),
          o('Casi una cuarta parte', 1, '$220 de $904,80 es alrededor del 24%.'),
          o('Menos del 10%', 0, 'Es más del doble.')
        ] },
        { tipo: 'multi', m: 2, p: 'Tu tabla dice que te quedaron $750,20, pero tu saldo del banco subió $740,20. ¿Qué puede explicar los $10 de diferencia?', ops: [
          o('Un gasto sin anotar, como una comisión del banco', 1, 'Tu tabla muestra más dinero del que hay en el banco.'),
          o('Un ingreso anotado que todavía no se cobró', 1, 'También hace que tu tabla muestre de más.'),
          o('Un gasto anotado dos veces', 0, 'Eso haría que tu tabla muestre menos, no más.'),
          o('Que el mes tenga 30 días', 0, 'No tiene relación.')
        ] },
        { tipo: 'elegir', m: 1, p: 'Un cliente te debe $150 del catering. ¿Dónde lo anotas?', ops: [
          o('No lo anoto hasta que pague.', 0, 'Se te olvidará y no sabrás quién te debe.'),
          o('Como ingreso con estado "pendiente".', 1, 'Así sabes cuánto vendiste y cuánto falta cobrar.'),
          o('Como gasto.', 0, 'Un cobro pendiente no es un gasto.')
        ] },
        { tipo: 'elegir', m: 1, p: '¿Qué le preguntas a la IA con tu resumen?', ops: [
          o('¿Qué gasto creció más frente a octubre y qué puedo hacer?', 1, 'Una pregunta concreta que lleva a una decisión.'),
          o('¿Soy buena para los negocios?', 0, 'No tiene datos para responder.'),
          o('Adivina cuánto venderé el año que viene.', 0, 'Sería una invención, no un cálculo.')
        ] }
      ] },
      { t: 'Arma tu pedido', resumen: 'Dejas listo el pedido para crear tu propio registro.', pasos: [
        { tipo: 'leer', m: 1, titulo: 'Lo juntas todo', html: '<p>Cuéntale a la IA tu negocio, tus columnas y categorías, y qué quieres ver cada mes.</p><p>Con eso te devuelve la hoja, las fórmulas y los pasos.</p>' },
        { tipo: 'armar', m: 4, guarda: true, intro: 'Completa el pedido con los datos de tu negocio, o usa el ejemplo de Marta.', min: 4,
          campos: [
            { id: 'negocio', label: 'Mi negocio', ph: 'Vendo… y tengo… clientes al mes', ej: 'Tengo una panadería con tres personas y unos 400 clientes al mes.' },
            { id: 'columnas', label: 'Columnas y categorías', ph: 'Fecha, tipo, valor… Ventas, insumos…', ej: 'Columnas: fecha, tipo, categoría, detalle, valor y estado. Categorías: ventas, insumos, arriendo, servicios, sueldos, empaque.' },
            { id: 'resumen', label: 'Quiero ver cada mes', ph: 'Ingresos, gastos y cuentas por cobrar', ej: 'Total de ingresos, total de gastos por categoría y cuentas por cobrar.' },
            { id: 'herramienta', label: 'Herramienta', ph: 'Hoja de cálculo de Google, Excel…', ej: 'Google Sheets. Dame las fórmulas ya escritas y los pasos uno por uno.' }
          ] },
        { tipo: 'elegir', m: 1, p: 'Pegaste tu pedido y la hoja no suma bien. ¿Qué haces?', ops: [
          o('Reviso los valores de la tabla: formato, texto en los números y fechas mezcladas.', 1, 'La mayoría de los errores vienen de los datos, no de la fórmula.'),
          o('Compro otro programa.', 0, 'El problema no está en el programa.'),
          o('Cambio las fórmulas al azar.', 0, 'Así tapas el error, pero no lo encuentras.')
        ] },
        { tipo: 'elegir', m: 1, p: '¿Cada cuánto actualizas tu registro?', ops: [
          o('Una vez al año.', 0, 'Para entonces ya no recordarás nada.'),
          o('Cada semana, unos 10 minutos.', 1, 'Poco y seguido es más fácil que mucho de una vez.'),
          o('Cuando me acuerde.', 0, 'Sin rutina, el registro queda incompleto.')
        ] }
      ] }
    ] },

    // ------------------------------------------------------------------ APP (60 min)
    app: { lecciones: [
      { t: 'Elige un problema pequeño', resumen: 'Pruebas una app real de pedidos y aprendes a elegir una primera idea que sí funcione.', pasos: [
        { tipo: 'leer', m: 1, titulo: 'El problema de Camila', html: '<p>Camila hace tortas por encargo. Anota los pedidos en WhatsApp y a veces se le pasa una fecha de entrega.</p><p>Quiere una app. ¿Por dónde empieza?</p>' },
        { tipo: 'multi', m: 2, p: '¿Cuáles son buenas ideas para una primera app?', ops: [
          o('Anotar pedidos y ver cuáles faltan entregar', 1, 'Resuelve una sola cosa.'),
          o('Una app para manejar todo mi negocio: ventas, inventario, nómina y redes', 0, 'Es demasiado grande para empezar.'),
          o('Una lista de clientes con teléfono y notas', 1, 'Pequeña y útil desde el primer día.'),
          o('Una red social como Instagram', 0, 'Es un proyecto de años, no una primera versión.')
        ] },
        { tipo: 'ordenar', m: 1, p: 'Ordena estas ideas de la más pequeña a la más grande.', items: [
          'Lista de pedidos pendientes.',
          'Pedidos con recordatorio por WhatsApp.',
          'Pedidos, pagos e inventario.',
          'App para todo el negocio.'
        ], porque: 'Empieza por la más pequeña: la puedes terminar y usar esta semana.' },
        { tipo: 'app', m: 3, intro: 'Esta es la primera versión de la app de Camila. Pruébala: agrega un pedido y marca uno como entregado.', opcionales: ['Notas', 'Precio'] },
        { tipo: 'chat', m: 2, intro: 'Ahora pídele a la IA que la cree. Compara.', pedidos: [
          { titulo: 'Pedido corto', texto: 'Hazme una app para mi negocio.', respuesta: '<p>¡Claro! ¿De qué tipo es tu negocio? ¿Qué quieres que haga la app? ¿Para celular o computador? Con más detalles la creo.</p>', nota: 'No hay nada que construir todavía: la IA tiene que preguntar todo.' },
          { titulo: 'Pedido con detalles', texto: 'Crea una app web sencilla para anotar pedidos de tortas. Tiene una lista de pendientes y un formulario con cliente, producto y fecha de entrega. Guarda los datos en el navegador.', respuesta: '<p>Listo. Creé una página con:</p><ul><li>Una lista de pedidos pendientes.</li><li>Un formulario de cliente, producto y fecha.</li><li>Un botón para marcar cada pedido como entregado.</li></ul><p>Guarda el código como <code>pedidos.html</code> y ábrelo en tu navegador.</p>', nota: 'Es lo que acabas de probar arriba.' }
        ] },
        { tipo: 'elegir', m: 1, p: 'Tu primera versión debe…', ops: [
          o('Tener todas las funciones que quizá quieras algún día.', 0, 'No la terminarás nunca.'),
          o('Hacer una sola cosa y hacerla bien.', 1, 'Una app pequeña que usas supera a una grande que no existe.'),
          o('Verse como las apps de las grandes empresas.', 0, 'El diseño viene después de que funcione.')
        ] }
      ] },
      { t: 'Busca inspiración', resumen: 'Miras cómo lo resuelven las mejores apps y te quedas con las ideas que sirven.', pasos: [
        { tipo: 'leer', m: 1, titulo: 'Nadie empieza en blanco', html: '<p>Los equipos que hacen buenas apps empiezan mirando cómo otros resolvieron algo parecido. Copian la <strong>idea</strong>, no el diseño ni la marca.</p><p>Para una app de pedidos, las referencias están en apps de tareas, tableros y calendarios que ya usas.</p>' },
        { tipo: 'elegir', m: 2, p: 'Camila quiere una app de pedidos. ¿Dónde busca inspiración primero?', ops: [
          o('Inventa todo desde cero, para que sea original.', 0, 'Pierdes semanas en cosas que otros ya probaron.'),
          o('En apps que resuelven algo parecido: tableros de tareas, listas con casillas y calendarios.', 1, 'Ahí ya hay ideas probadas con millones de personas.'),
          o('Copia una app grande tal cual, con su logo y colores.', 0, 'Copiar la marca no sirve y trae problemas. Toma la idea, no el diseño.')
        ] },
        { tipo: 'clasificar', m: 3, p: 'Estas son ideas de apps conocidas. ¿Cuáles copia Camila en su primera versión?', opciones: ['La copio ahora', 'La dejo para después'],
          filas: [
            { detalle: 'Tablero con columnas Pendiente, En proceso y Entregado, como los tableros tipo Trello.', resp: 'La copio ahora' },
            { detalle: 'Lista simple con casilla para marcar lo hecho, como las apps de tareas.', resp: 'La copio ahora' },
            { detalle: 'Vista de calendario con todas las fechas de entrega.', resp: ['La dejo para después', 'La copio ahora'], nota: 'Es útil, pero la lista ordenada por fecha basta para empezar.' },
            { detalle: 'Mapa con el seguimiento del repartidor, como las apps de entregas.', resp: 'La dejo para después' },
            { detalle: 'Chat con el cliente dentro de la app.', resp: 'La dejo para después' }
          ] },
        { tipo: 'multi', m: 2, p: 'Con esas ideas, ¿qué pantallas necesita la primera versión?', ops: [
          o('Lista de pedidos pendientes', 1, 'Es la pantalla principal.'),
          o('Formulario de pedido nuevo', 1, 'Sin esto no hay pedidos.'),
          o('Pantalla de pagos con tarjeta', 0, 'Es una segunda versión.'),
          o('Tienda en línea para clientes', 0, 'Es otro proyecto.')
        ] },
        { tipo: 'armar', m: 2, intro: 'Anota tu inspiración y las pantallas de tu app, o usa el ejemplo de Camila.', min: 3,
          campos: [
            { id: 'referencia', label: 'Qué app miro y qué idea tomo', ph: 'De una app de tareas tomo la lista con casillas.', ej: 'De las apps de tareas tomo la lista con casilla para marcar lo entregado.' },
            { id: 'pantalla1', label: 'Pantalla 1: qué ve y qué toca', ph: 'La lista de pendientes. Puede marcar uno como entregado.', ej: 'La lista de pedidos pendientes, ordenados por fecha. Puede marcar uno como entregado.' },
            { id: 'pantalla2', label: 'Pantalla 2: qué ve y qué toca', ph: 'Un formulario con cliente, producto y fecha.', ej: 'Un formulario con cliente, producto y fecha de entrega. Toca Guardar.' },
            { id: 'tamano', label: 'Qué dejo para después', ph: 'Pagos, calendario, avisos por WhatsApp…', ej: 'Pagos, calendario y avisos por WhatsApp.' }
          ] }
      ] },
      { t: 'Pide la primera versión', resumen: 'Escribes el pedido, pruebas el resultado y aprendes a revisar lo que te devuelve.', pasos: [
        { tipo: 'construir', m: 4, intro: 'Arma el pedido para la app de Camila. Cada pieza hace la respuesta más precisa.', base: 'Crea una app para mis pedidos.', meta: 4,
          piezas: [
            { etiqueta: 'Problema', texto: 'Anoto los pedidos en WhatsApp y se me pasan las fechas de entrega.' },
            { etiqueta: 'Pantallas', texto: 'Dos pantallas: la lista de pendientes y el formulario de pedido nuevo.' },
            { etiqueta: 'Datos', texto: 'Cada pedido guarda cliente, producto, fecha y estado.' },
            { etiqueta: 'Dónde corre', texto: 'Que funcione en el celular y guarde los datos en el navegador.' },
            { etiqueta: 'Límites', texto: 'Hazla simple: sin cuentas de usuario ni pagos.' }
          ],
          niveles: [
            { desde: 0, html: '<p>Puedo ayudarte. ¿Qué tipo de pedidos? ¿Qué datos guardas? ¿Quién la usa? Cuéntame más.</p>' },
            { desde: 2, html: '<p>Aquí tienes una página con un formulario y una lista de pedidos. Si quieres cambios en lo que guarda o en las pantallas, dímelo.</p>' },
            { desde: 4, html: '<p>Listo. Una sola página con dos vistas: <strong>Pendientes</strong> y <strong>Pedido nuevo</strong>. Cada pedido guarda cliente, producto, fecha y estado en el navegador. Sin cuentas ni pagos. Está pensada para el celular.</p>' }
          ] },
        { tipo: 'app', m: 3, intro: 'Esto es lo que la IA te devolvió. Úsala: agrega un pedido y márcalo como entregado.' },
        { tipo: 'multi', m: 2, p: 'Antes de usar el código que te dio la IA, ¿qué compruebas?', ops: [
          o('Que no incluya claves, contraseñas o enlaces extraños', 1, 'Es la primera revisión de seguridad.'),
          o('Que entiendas, aunque sea en resumen, qué hace cada parte', 1, 'Si no lo entiendes, pídele que te lo explique.'),
          o('Que sea largo', 0, 'El largo no dice nada.'),
          o('Que lo pruebes con datos inventados antes de usar clientes reales', 1, 'Así un error no daña nada real.')
        ] },
        { tipo: 'elegir', m: 1, p: 'Ya tienes el código. ¿Qué haces?', ops: [
          o('Lo uso con todos mis clientes desde mañana.', 0, 'Falta probarlo.'),
          o('Lo guardo, lo abro en mi navegador y lo pruebo con datos de prueba.', 1, 'Es el paso que viene en la próxima lección.'),
          o('Le pido que le agregue pagos.', 0, 'Primero que funcione lo que ya tiene.')
        ] }
      ] },
      { t: 'Pruébala como tu cliente', resumen: 'Intentas romperla, encuentras fallas y aprendes a reportarlas.', pasos: [
        { tipo: 'leer', m: 1, titulo: 'Prueba para romperla', html: '<p>Una persona real hará cosas que no imaginaste: dejar campos vacíos, escribir textos larguísimos, cerrar la página a la mitad.</p><p>Hazlo tú primero.</p>' },
        { tipo: 'probar', m: 4, intro: 'Prueba la app de Camila con estos casos y mira qué pasa.', casos: [
          { t: 'Guardar un pedido con el nombre vacío', r: 'Se guardó un pedido sin nombre.', falla: 1 },
          { t: 'Guardar una fecha de entrega de ayer', r: 'Se guardó sin ningún aviso.', falla: 1 },
          { t: 'Escribir un producto de 200 letras', r: 'El texto se salió de la pantalla y tapó el botón.', falla: 1 },
          { t: 'Guardar un pedido normal', r: 'Funciona bien: aparece en la lista.', falla: 0 }
        ] },
        { tipo: 'elegir', m: 2, p: '¿Cuál es la mejor forma de anotar una falla?', ops: [
          o('"No funciona."', 0, 'No dice qué intentaste ni qué pasó.'),
          o('"Dejé el nombre vacío, esperaba un aviso y se guardó el pedido."', 1, 'Qué hiciste, qué esperabas y qué pasó.'),
          o('"Está mal."', 0, 'No sirve para corregir nada.')
        ] },
        { tipo: 'ordenar', m: 2, p: 'Ordena un reporte de falla para la IA.', items: [
          'Qué hice: dejé el nombre vacío y toqué Guardar.',
          'Qué esperaba: un aviso que pidiera el nombre.',
          'Qué pasó: se guardó un pedido sin nombre.',
          'Qué pido: corrige solo esto.'
        ], porque: 'Hecho, esperado, real y pedido: así la IA no adivina.' },
        { tipo: 'elegir', m: 1, p: 'Encontraste tres fallas. ¿Cuántas le pides corregir por mensaje?', ops: [
          o('Una por mensaje.', 1, 'Si algo se rompe, sabrás cuál cambio fue.'),
          o('Las tres juntas.', 0, 'Si algo se rompe, no sabrás por cuál fue.'),
          o('Ninguna: la dejo así.', 0, 'Las fallas no se arreglan solas.')
        ] }
      ] },
      { t: 'Corrige un error a la vez', resumen: 'Practicas el mensaje de corrección que sí funciona.', pasos: [
        { tipo: 'leer', m: 1, titulo: 'Un error, un mensaje', html: '<p>Cuando pides cinco cambios a la vez, la IA toca cinco cosas y puede romper otras.</p><p>Corrige una falla, prueba, y recién entonces sigue con la siguiente.</p>' },
        { tipo: 'chat', m: 3, intro: 'Camila encontró que al guardar un pedido sin fecha, la lista queda en blanco. Prueba dos mensajes.', pedidos: [
          { titulo: 'Muchos cambios', texto: 'Arréglala, no funciona bien, y además cámbiale los colores, agrégale pagos y que se vea más bonita.', respuesta: '<p>He hecho varios cambios: nuevos colores, un botón de pagos y un diseño distinto.</p><p class="td-error">⚠ Al probar: la lista ya no se actualiza y el botón de pagos no hace nada.</p>', nota: 'Pidió cinco cosas y ahora hay fallas nuevas, sin saber cuál cambio las causó.' },
          { titulo: 'Un solo cambio', texto: 'Al guardar un pedido sin fecha, la lista queda en blanco. Esperaba un aviso que diga "Falta la fecha". Corrige solo eso.', respuesta: '<p>Listo. Agregué una revisión: si falta la fecha, aparece "Falta la fecha" y el pedido no se guarda. No cambié nada más.</p>', nota: 'Un cambio, una prueba, y todo lo demás sigue funcionando.' }
        ] },
        { tipo: 'elegir', m: 2, p: 'La IA dice que corrigió el error. ¿Qué haces?', ops: [
          o('Repito la prueba que falló y una prueba normal.', 1, 'Compruebas que se arregló y que no se rompió otra cosa.'),
          o('Confío y paso a lo siguiente.', 0, 'Podría seguir fallando.'),
          o('Le pido que me lo jure.', 0, 'Su palabra no prueba nada; la prueba sí.')
        ] },
        { tipo: 'ordenar', m: 2, p: 'Ordena los ajustes: primero lo que rompe la app.', items: [
          'Que no se guarden pedidos sin nombre.',
          'Que avise si la fecha ya pasó.',
          'Cambiar los colores.',
          'Agregar pagos.'
        ], porque: 'Primero las fallas, luego el diseño, al final las funciones nuevas.' },
        { tipo: 'multi', m: 2, p: '¿Qué NO pides en el mismo mensaje que una corrección?', ops: [
          o('Funciones nuevas', 1, 'Mezclarlas esconde de dónde viene cada falla.'),
          o('Cambios de diseño', 1, 'Se piden después.'),
          o('Otra corrección distinta', 1, 'Una por mensaje.'),
          o('Que repita la prueba que falló', 0, 'Eso sí va junto con la corrección.')
        ] }
      ] },
      { t: 'Escribe tu pedido completo', resumen: 'Dejas listo el pedido para construir tu app.', pasos: [
        { tipo: 'leer', m: 1, titulo: 'Lo juntas todo', html: '<p>Un buen pedido cuenta el problema, las pantallas, los datos, los límites y cómo se prueba.</p><p>Con eso la IA hace una primera versión que sí puedes usar.</p>' },
        { tipo: 'armar', m: 6, guarda: true, intro: 'Escribe el pedido de tu propia app, o usa el ejemplo de Camila.', min: 5,
          campos: [
            { id: 'problema', label: 'Problema', ph: 'Pierdo pedidos porque los anoto en…', ej: 'Pierdo pedidos de tortas porque los anoto en WhatsApp y se me pasan las fechas.' },
            { id: 'usuario', label: 'Quién la usa', ph: 'Yo y dos personas de ventas', ej: 'Yo, desde el celular.' },
            { id: 'pantallas', label: 'Pantallas', ph: '1. Lista de pendientes. 2. Pedido nuevo.', ej: '1. Lista de pendientes, con botón para marcar entregado. 2. Formulario de pedido nuevo.', area: 1 },
            { id: 'datos', label: 'Datos que guarda', ph: 'Cliente, producto, fecha y estado', ej: 'Cliente, producto, fecha de entrega y estado.' },
            { id: 'limites', label: 'Límites', ph: 'Sin cuentas ni pagos', ej: 'Sin cuentas de usuario, sin pagos. Que guarde los datos en el navegador.' },
            { id: 'prueba', label: 'Cómo la pruebo', ph: 'Con tres pedidos inventados…', ej: 'Con tres pedidos inventados, uno con el nombre vacío y otro con fecha pasada.' }
          ] },
        { tipo: 'multi', m: 2, p: 'Revisa tu pedido. ¿Qué debe tener?', ops: [
          o('Un problema concreto', 1, 'Sin esto la IA no sabe qué resolver.'),
          o('Las pantallas y lo que se puede tocar', 1, 'Define lo que se construye.'),
          o('Los datos que guarda', 1, 'Define lo que recuerda la app.'),
          o('Todas las funciones que quizá quieras en el futuro', 0, 'Se pide después, no en la primera versión.'),
          o('Límites claros (sin pagos, sin cuentas)', 1, 'Mantienen la primera versión pequeña.')
        ] },
        { tipo: 'elegir', m: 1, p: '¿Y ahora?', ops: [
          o('Pego mi pedido en mi IA, pruebo y corrijo una falla a la vez.', 1, 'Es todo el método.'),
          o('Espero a tener todas las ideas antes de empezar.', 0, 'Siempre faltará una.'),
          o('Le pido a la IA que decida el problema.', 0, 'El problema solo lo conoces tú.')
        ] }
      ] }
    ] }
  };
})();
