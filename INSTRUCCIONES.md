# Conectar las confirmaciones a una planilla de Google (5 minutos)

1. Crea una planilla nueva en Google Sheets, por ejemplo "Confirmaciones matrimonio".
2. Menú **Extensiones > Apps Script**. Borra lo que aparece y pega el contenido de `rsvp_apps_script.gs`. Guarda.
3. Botón **Implementar > Nueva implementación**. En el engranaje elige **Aplicación web**.
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona**
4. Pulsa **Implementar**, autoriza con tu cuenta de Google (aparece un aviso de "app no verificada": Configuración avanzada > Ir al proyecto).
5. Copia la **URL de la aplicación web** (termina en `/exec`) y pásasela a Claude.

Cada confirmación agrega una fila con: fecha, invitado, grupo, si viene, quiénes vienen, cuántos, quiénes no, dieta, alojamiento y nota.
