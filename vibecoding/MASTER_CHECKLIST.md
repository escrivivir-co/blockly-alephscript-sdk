# Master Checklist - blockly-alephscript-sdk
# Implementation Checklist — blockly-alephscript-sdk

Estado general: En curso

- [x] Fase de búsqueda (F1) — análisis de codebase y mapeo de roles
  - [x] Mapear repos clave y roles (core/orchestrator, socket server, UIs)
  - [x] Identificar contratos AlephScript (cliente, canales App/Sys/UI, rooms, Orchestrator)
  - [x] Verificar patrón de distribución (GamificationUI + postinstall → public_templates)
  - [x] Revisión del estado actual del paquete (blocks, generators, examples, UI Angular)

---

## Iteración 1 — Foundation & Validación del Paquete
- [ ] Revisar y consolidar estructura monorepo (packages/*):
  - [x] packages/blockly-alephscript-blocks (bloques + generators)
  - [x] packages/blockly-gamify-ui (Angular app para cargar proyectos)
  - [x] scripts/postinstall.cjs (automatización de distribución)
- [ ] Normalizar tsconfig y scripts de build/test/lint en raíz y paquetes
- [ ] Integrar CI básico (build + tests)

## Iteración 2 — Bloques base AlephScript
- [ ] Bloque Bot (configuración + conexión)
- [ ] Bloques de Canal (App/Sys/UI) — entrada/salida de mensajes
- [ ] Bloque Orchestrator — pegamento de streams (RxJS o equivalente en runtime)
- [ ] Bloques Room (join/leave/broadcast)
- [ ] Bloques Message/Format (plantillas por canal)

## Iteración 3 — Generators (JavaScript)
- [ ] Generators para Bot/Canales/Orchestrator/Room/Format
- [ ] Contratos de payload por canal (AppMessage/SysMessage/UIMessage)
- [ ] Compatibilidad con AlephScriptClient (socket.io) desde JS generado

## Iteración 4 — Toolbox y UX Blockly
- [ ] Categorías y orden de bloques
- [ ] Tooltips y ayudas
- [ ] Bloques de ejemplo y mini-snippets

## Iteración 5 — Ejemplos y Demos
- [ ] Proyectos de ejemplo (workspaces) equivalentes a:
  - [ ] Basic Bot Connection
  - [ ] Multi-Channel Bot
  - [ ] Orchestrator Pipeline
  - [ ] Cross-Room Communication
  - [ ] Dashboard Monitoring
  - [ ] Complete System Demo

## Iteración 6 — Integración con blockly-gamify-ui
- [ ] Servicio AlephScript + Discovery (reusar/ajustar existente)
- [ ] IFrame viewer para ejecutar/cargar proyectos
- [ ] Postinstall: copiar dist a public_templates (patrón GamificationUI)

## Iteración 7 — Testing y Calidad
- [ ] Tests unitarios de generators
- [ ] Pruebas de compilación y ejecución mínima (smoke)
- [ ] Lint + formato + tipos estrictos

## Iteración 8 — Documentación
- [ ] README general con overview y quickstart
- [ ] Guía de generators (API de bloques)
- [ ] Ejemplos paso a paso y troubleshooting

## Iteración 9 — Publicación
- [ ] Versionado semántico
- [ ] Build produccion y empaquetado tgz
- [ ] Validación de instalación local y desde tarball

## Iteración 10 — Feedback loop
- [ ] Recoger feedback desde UIs hermanas (threejs/web-rtc/blockly)
- [ ] Ajustes de DX y bloques adicionales según necesidades

---

Referencias de la codebase
- Core/Clientes/Orquestación: `state-machine-mcp-driver/`
- Servidor Socket.IO y ejemplos: `socket-gym/`
- UIs Gamification y patrón de distribución: `threejs-gamify-ui/`, `web-rtc-gamify-ui/`
- Homólogo Node-RED (inspiración de flujos y contratos): `blockly-alephscript-sdk/`
