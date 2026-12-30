# Canva Gym Box · Demo comercial

Abre Canva-Gym-Box.html en Edge o Chrome actualizado. El recorrido de prueba funciona sin conexión. Google Maps y el enlace externo al PAR-Q+ oficial requieren internet. Las reseñas son ilustrativas. La imagen del interior es una recreación.

## Presentación en un minuto

1. Pulsa Ver planes y muestra el plan Pro mensual por $140.000 COP. Cambia a Trimestral para ver el ahorro del 10 %.
2. Pulsa Elegir Pro. El primer pago suma $378.000 y $30.000 de matrícula. En la renovación solo se cobran $378.000.
3. Pulsa Continuar, Usar datos de ejemplo y Continuar al pago.
4. Alterna entre En la web y WhatsApp. En WhatsApp, abre el enlace de pago del mensaje. Marca la autorización y simula el pago.
5. Descarga el QR. Finaliza y muestra los horarios resumidos y el detalle por día.

Los datos son ilustrativos. El QR contiene un identificador de prueba. No hay mensajería, autorización bancaria, tokenización real, validación de ingreso ni almacenamiento de socios. El cuestionario es una adaptación para mostrar el flujo. Las imágenes de entrenamiento y las siluetas son generadas y la marca es una interpretación de la fachada.

## Desarrollo

- npm ci y npm run dev para desarrollo con Astro, Svelte y Tailwind.
- src/plans.js contiene planes, matrícula, descuentos, horarios y preguntas.
- npm run portable recompila dist y el HTML independiente.
- node --test verifica importes y fechas. node verify.mjs prueba el HTML en Edge y guarda capturas en .impeccable/review/.
- Mantén PRODUCT.md, DESIGN.md, .impeccable/config.json, .impeccable/design.json y .impeccable/surfaces/ con el código.




## Panel del dueño

Abre Panel-Canva-Gym.html junto al HTML comercial o visita /admin/ en la demo. El botón Ver mi web abre la landing. En Pendientes, elige WhatsApp, edita el texto y pulsa Simular envío. Luego puedes simular el pago y confirmar su efecto en ambos saldos. Reiniciar demo restaura los ejemplos de los tres meses.

El panel usa datos ficticios independientes de las inscripciones de la landing. Las acciones se conservan en sessionStorage por pestaña y fecha de corte. Es una demostración pública sin autenticación. No introduzcas datos personales ni de tarjetas. No hay conexión con un banco ni con WhatsApp.

Para reconstruir ambos HTML usa npm run portable. El servidor opcional node demo-server.mjs solo expone los HTML en el puerto local 4357 y lee los archivos al arrancar. Para las pruebas con Edge usa node verify-admin.mjs.
