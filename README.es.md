<p align="center">
  <picture>
    <source media="(max-width: 600px)" srcset="assets/banner-movil.es.svg">
    <img src="assets/banner.es.svg" alt="Mercury, base para bots de Discord" width="100%">
  </picture>
</p>

[![CI](https://img.shields.io/github/actions/workflow/status/3spC0d3x/mercury-discord-bot-base/ci.yml?branch=main&label=TESTS&style=for-the-badge&labelColor=000000&color=2b2b2b)](https://github.com/3spC0d3x/mercury-discord-bot-base/actions/workflows/ci.yml)
[![CodeQL](https://img.shields.io/github/actions/workflow/status/3spC0d3x/mercury-discord-bot-base/codeql.yml?branch=main&label=CODEQL&style=for-the-badge&labelColor=000000&color=2b2b2b)](https://github.com/3spC0d3x/mercury-discord-bot-base/actions/workflows/codeql.yml)
[![Release](https://img.shields.io/github/v/release/3spC0d3x/mercury-discord-bot-base?color=2b2b2b&style=for-the-badge&labelColor=000000)](https://github.com/3spC0d3x/mercury-discord-bot-base/releases)
![Node](https://img.shields.io/badge/node-%E2%89%A520.6-2b2b2b?logo=node.js&logoColor=ffffff&style=for-the-badge&labelColor=000000)
[![Licencia](https://img.shields.io/badge/licencia-MIT-2b2b2b?style=for-the-badge&labelColor=000000)](LICENSE)

[English](README.md) · **Español**

Plantilla limpia para crear un bot de Discord en JavaScript. Incluye una bienvenida personalizada y un panel de estado público con estilo cyberpunk morado, amarillo, verde y rojo.

No contiene tokens, IDs de servidores, mensajes privados ni datos del creador.

## Cómo se usa

1. `npm install` (o doble clic en `INSTALAR.cmd`).
2. Copia `.env.example` a `.env` y pon el token, el ID de la aplicación y el de tu servidor.
3. `npm run deploy` una vez para registrar los comandos.
4. `npm start` (o `INICIAR.cmd`) y, en Discord, `/configurar estado` y `/configurar bienvenida`.

Los pasos detallados están en [Instalación](#instalación).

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

## Tests

```bash
npm test
```

Comprueban los comandos (nombres válidos para Discord y permisos), la lectura de `.env` (errores claros si falta algo) y el guardado de datos. Se ejecutan solos en GitHub Actions con cada cambio, en Node 20 y 22, y CodeQL analiza el código en busca de fallos de seguridad. Historial de versiones en [CHANGELOG.md](CHANGELOG.md).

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
