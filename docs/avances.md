# Avances de la tienda y los cursos

Rama: `persona3-tienda-cursos`. Para verla: `python3 -m http.server 8090` dentro del repo y abrir `http://localhost:8090/cursos.html`.

## 21 de diciembre, avance 2

**Cursos (`cursos.html`)**
- Foto nítida de Andrés en clase, ejemplo de antes y después, y oferta de las tres cápsulas por $18.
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

## Pendiente
- Enlazar `desarrollos.html` y `cursos.html` en el menú de las demás páginas.
- Fotos, nombres y permiso del equipo de desarrollo para presentarlo en Desarrollos.
- Precios ficticios y textos de las lecciones: los debe revisar Andrés.
