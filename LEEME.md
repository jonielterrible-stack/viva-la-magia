# Viva la Magia - web de la gira (Vercel)
1. Subir esta carpeta a Vercel (repositorio de GitHub o `npx vercel --prod` desde un ordenador). Sin comando de build.
2. En el proyecto: Storage / Marketplace > Upstash Redis > crear y conectar.
3. Settings > Environment Variables: ADMIN_PASSWORD = contraseña larga nueva.
4. Redeploy.
5. Panel: /panel-magia (gira, cartel, disfraces, precios, fechas ocupadas, fianza, envío, PayPal, condiciones).

Comprobar tras publicar: entrar al panel, guardar una fecha y un disfraz con foto, hacer un pedido de prueba.

Pendiente:
- Plan Pro de Vercel (Hobby no permite uso comercial).
- Aviso legal, privacidad y condiciones de alquiler.
- El pago no se verifica ni bloquea fechas solo: revisar en PayPal y marcar la fecha en el panel.
- Permisos de los personajes del cartel; el cartel actual es del 7 de noviembre (ya pasado).
