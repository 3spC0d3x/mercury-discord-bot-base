# Cambios

Todos los cambios importantes de Mercury. Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/); versiones según [SemVer](https://semver.org/lang/es/).

## [Sin publicar]

### Añadido
- README en inglés (la versión en español pasa a `README.es.md`).
- Análisis de seguridad con CodeQL y avisos de Dependabot para npm y las GitHub Actions.

## [1.0.0] - 2026-12-16

### Añadido
- Slash commands `/ping`, `/ayuda` y `/configurar estado|bienvenida`.
- Canal de bienvenida de solo lectura con mensaje personalizado para cada miembro nuevo.
- Panel público de estado arriba del servidor, con pulso cada minuto y vigilante que lo pone en rojo tras cinco minutos sin señal.
- Soporte para varios servidores (`GUILD_IDS`) y configuración por `.env` sin tokens en el repo.
- 8 pruebas con `node:test` y GitHub Actions en Node 20 y 22.

[Sin publicar]: https://github.com/3spC0d3x/mercury-discord-bot-base/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/3spC0d3x/mercury-discord-bot-base/releases/tag/v1.0.0
