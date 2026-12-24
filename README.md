<p align="center">
  <picture>
    <source media="(max-width: 600px)" srcset="assets/banner-movil.svg">
    <img src="assets/banner.svg" alt="Mercury, Discord bot base" width="100%">
  </picture>
</p>

[![CI](https://img.shields.io/github/actions/workflow/status/3spC0d3x/mercury-discord-bot-base/ci.yml?branch=main&label=TESTS&style=for-the-badge&labelColor=000000&color=2b2b2b)](https://github.com/3spC0d3x/mercury-discord-bot-base/actions/workflows/ci.yml)
[![CodeQL](https://img.shields.io/github/actions/workflow/status/3spC0d3x/mercury-discord-bot-base/codeql.yml?branch=main&label=CODEQL&style=for-the-badge&labelColor=000000&color=2b2b2b)](https://github.com/3spC0d3x/mercury-discord-bot-base/actions/workflows/codeql.yml)
[![Release](https://img.shields.io/github/v/release/3spC0d3x/mercury-discord-bot-base?color=2b2b2b&style=for-the-badge&labelColor=000000)](https://github.com/3spC0d3x/mercury-discord-bot-base/releases)
![Node](https://img.shields.io/badge/node-%E2%89%A520.6-2b2b2b?logo=node.js&logoColor=ffffff&style=for-the-badge&labelColor=000000)
[![License](https://img.shields.io/badge/license-MIT-2b2b2b?style=for-the-badge&labelColor=000000)](LICENSE)

**English** · [Español](README.es.md)

A clean template for building a Discord bot in JavaScript. It includes a custom welcome and a public status panel with a purple, yellow, green and red cyberpunk style.

It contains no tokens, server IDs, private messages or creator data.

> Commands and channel names are in Spanish.

## How to use it

1. `npm install` (or double-click `INSTALAR.cmd`).
2. Copy `.env.example` to `.env` and fill in the token, the application ID and your server's ID.
3. `npm run deploy` once to register the commands.
4. `npm start` (or `INICIAR.cmd`) and, in Discord, `/configurar estado` and `/configurar bienvenida`.

The detailed steps are in [Installation](#installation).

## What's included

- `/ping`: checks whether the bot responds.
- `/ayuda`: shows the available commands (help).
- `/configurar bienvenida`: creates `👋・bienvenida` (welcome), visible to everyone and writable only by Mercury.
- `/configurar estado`: creates `🟢・mercury-estado` (status) at the top of the server, visible to everyone and writable only by Mercury.
- Automatic heartbeat: the panel updates every minute.
- Optional watchdog: if the bot gives no sign of life for five minutes, the panel turns red.
- Support for one or several servers via `GUILD_IDS`.

## Requirements

- Node.js 20.6 or newer.
- A bot application created in the [Discord Developer Portal](https://discord.com/developers/applications).
- Administrator permissions on your server, or the permissions listed below.

## Installation

1. Download or clone this repository.
2. Run `npm install` or open `INSTALAR.cmd` on Windows.
3. Copy `.env.example` and rename it to `.env`.
4. Fill in `.env`:

```env
DISCORD_TOKEN=your_bot_token
CLIENT_ID=your_application_id
GUILD_IDS=your_server_id
GUILD_ID=your_server_id
```

5. In the Discord Developer Portal, open **Bot** and turn on **Server Members Intent**.
6. Invite the bot with these permissions: View Channels, Send Messages, Embed Links, Manage Channels and Manage Messages.
7. Run `npm run deploy` to register the commands.
8. Run `npm start` or open `INICIAR.cmd`.

## First use

Inside Discord, use:

```text
/configurar estado
/configurar bienvenida
```

The status channel is placed at the top. A green panel confirms Mercury is running. `INICIAR.cmd` also starts an independent watchdog; if Mercury goes down, after five minutes it turns the panel red. If the PC is completely off, Discord shows the last heartbeat until the connection comes back.

## Structure

```text
src/
  index.js             Bot and commands
  commands.js          Slash command definitions
  deploy-commands.js   Command registration
  status.js            Status panel and heartbeat
  watchdog.js          Five-minute watchdog
  welcome.js           Custom welcome
  config.js            Safe configuration loading
data/                  Local configuration created at runtime (ignored by Git)
```

## Tests

```bash
npm test
```

They check the commands (valid Discord names and permissions), `.env` loading (clear errors when something is missing) and data storage. They run automatically on GitHub Actions on every change, on Node 20 and 22, and CodeQL scans the code for security issues. Version history in [CHANGELOG.md](CHANGELOG.md).

## Security

- Never publish `.env`.
- Never share your bot's token.
- If a token leaks, press **Reset Token** in the Discord Developer Portal and replace it in `.env`.
- Don't use personal accounts as selfbots: always use an official bot account.

## Publishing to GitHub

```bash
git init
git add .
git commit -m "Initial Mercury bot base"
git branch -M main
git remote add origin https://github.com/YOUR_USER/mercury-discord-bot-base.git
git push -u origin main
```

Before publishing, check that `.env` does not show up in `git status`.

## License

MIT. You may reuse and modify this base as long as you keep the license notice.
