# ☿ Mercury — Discord Bot Base

Plantilla limpia para crear un bot de Discord en JavaScript. Incluye una bienvenida personalizada y un panel de estado público con estilo cyberpunk morado, amarillo, verde y rojo.

No contiene tokens, IDs de servidores, mensajes privados ni datos del creador.

## Qué incluye

- `/ping`: comprueba si el bot responde.
- `/ayuda`: muestra los comandos disponibles.
- `/configurar bienvenida`: crea `👋・bienvenida`, visible para todos y solo escribible por Mercury.
- `/configurar estado`: crea `🟢・mercury-estado` arriba del servidor, visible para todos y solo escribible por Mercury.
- Pulso automático: el panel se actualiza cada minuto.
- Vigilante opcional: si el bot no da señales en cinco minutos, cambia el panel a rojo.
- Soporte para uno o varios servidores mediante `GUILD_IDS`.

## Requisitos

- Node.js 20.6 o superior.
- Una aplicación de bot creada en el [Discord Developer Portal](https://discord.com/developers/applications).
- Permisos de administrador en tu servidor o los permisos indicados más abajo.

## Instalación

1. Descarga o clona este repositorio.
2. Ejecuta `npm install` o abre `INSTALAR.cmd` en Windows.
3. Copia `.env.example` y renómbralo como `.env`.
4. Rellena `.env`:

```env
DISCORD_TOKEN=tu_token_de_bot
CLIENT_ID=tu_application_id
GUILD_IDS=la_id_de_tu_servidor
GUILD_ID=la_id_de_tu_servidor
```

5. En Discord Developer Portal, abre **Bot** y activa **Server Members Intent**.
6. Invita el bot con los permisos: Ver canales, Enviar mensajes, Insertar enlaces, Gestionar canales y Gestionar mensajes.
7. Ejecuta `npm run deploy` para registrar los comandos.
8. Ejecuta `npm start` o abre `INICIAR.cmd`.

## Primer uso

Dentro de Discord, usa:

```text
/configurar estado
/configurar bienvenida
```

El canal de estado se coloca arriba. El panel verde confirma que Mercury está funcionando. El archivo `INICIAR.cmd` también inicia un vigilante independiente; si Mercury se cae, tras cinco minutos cambiará el panel a rojo. Si el PC está apagado por completo, Discord mostrará el último pulso hasta que vuelva a haber conexión.

## Estructura

```text
src/
  index.js             Bot y comandos
  commands.js          Definición de slash commands
  deploy-commands.js   Registro de comandos
  status.js            Panel de estado y pulso
  watchdog.js          Vigilante de cinco minutos
  welcome.js           Bienvenida personalizada
  config.js            Lectura segura de configuración
data/                  Configuración local generada al ejecutar (ignorada por Git)
```

## Seguridad

- Nunca publiques `.env`.
- Nunca compartas el token de tu bot.
- Si un token se filtra, pulsa **Reset Token** en Discord Developer Portal y sustitúyelo en `.env`.
- No uses cuentas personales como selfbots: utiliza siempre una cuenta de bot oficial.

## Publicar en GitHub

```bash
git init
git add .
git commit -m "Initial Mercury bot base"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/mercury-discord-bot-base.git
git push -u origin main
```

Antes de publicar, comprueba que `.env` no aparezca en `git status`.

## Licencia

MIT. Puedes reutilizar y modificar esta base conservando el aviso de licencia.
