# Integración con ALEPH Scriptorium

> **Submódulo**: `blockly-alephscript-sdk`  
> **Rama de integración**: `integration/beta/scriptorium`  
> **Plugin asociado**: `blockly-editor`  
> **Fecha**: 2025-12-24

---

## Arquitectura del Submódulo

```
blockly-alephscript-sdk/
├── packages/
│   ├── blockly-alephscript-blocks/    # Librería de bloques personalizados
│   │   ├── src/
│   │   │   ├── blocks/                # Definiciones de bloques
│   │   │   ├── generators/            # Generadores JavaScript
│   │   │   └── toolbox/               # Configuración de toolbox
│   │   └── README.md
│   │
│   ├── blockly-gamify-ui/             # Editor visual Angular (IDE)
│   │   ├── src/
│   │   │   ├── app/components/        # Componentes UI
│   │   │   └── services/              # Servicios Angular
│   │   └── README.md
│   │
│   └── blockly-runtime-gamify-ui/     # Runtime para ejecutar código generado
│       └── src/
│
├── examples/
│   └── projects/                      # Proyectos de ejemplo
│
├── scripts/
│   ├── configure.cjs                  # Configuración del SDK
│   └── postinstall.cjs                # Post-instalación
│
└── vibecoding/                        # Documentación de desarrollo
    ├── .agents.md                     # Agentes del proyecto
    └── MASTER_CHECKLIST.md            # Checklist de desarrollo
```

## Tecnologías

| Componente | Stack |
|------------|-------|
| Bloques | TypeScript, Blockly Core |
| Editor UI | Angular 19, Material Design |
| Runtime | JavaScript vanilla |
| Comunicación | Socket.IO, WebSockets |
| Build | npm workspaces, ESBuild |

## Mapeo Ontológico con Scriptorium

| blockly-alephscript-sdk | Scriptorium | Función |
|-------------------------|-------------|---------|
| `blockly-alephscript-blocks` | FIA paradigmas (as-gym) | Paletas de bloques por paradigma |
| `blockly-gamify-ui` | Teatro (visor impress.js) | Editor visual para agentes |
| `blockly-runtime-gamify-ui` | ARG_BOARD (ejecución) | Ejecutor de lógica en obras |
| Socket.IO client | alephscript-network-sdk | Comunicación P2P |
| Generadores JavaScript | AGENT_CREATOR | Código inyectable en agentes |

### Integración con Plugins Existentes

```
┌─────────────────────────────────────────────────────────────────────────┐
│                     FLUJO DE CREACIÓN DE PERSONAJES                      │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│   ┌─────────────┐    ┌─────────────┐    ┌─────────────┐                 │
│   │ AGENT_      │───▶│   AS-GYM    │───▶│  BLOCKLY    │                 │
│   │ CREATOR     │    │ (paradigma) │    │  EDITOR     │                 │
│   │             │    │             │    │             │                 │
│   │ - Receta    │    │ - FIA       │    │ - Paleta    │                 │
│   │ - Agente    │    │ - Lógica    │    │ - Bloques   │                 │
│   │   base      │    │ - Autómata  │    │ - Código JS │                 │
│   └─────────────┘    └─────────────┘    └─────────────┘                 │
│          │                  │                  │                         │
│          └──────────────────┼──────────────────┘                         │
│                             ▼                                            │
│                    ┌─────────────────┐                                   │
│                    │   ARG_BOARD     │                                   │
│                    │   (obras.json)  │                                   │
│                    │                 │                                   │
│                    │ - Registrar     │                                   │
│                    │   actor         │                                   │
│                    │ - Asignar       │                                   │
│                    │   rutina.js     │                                   │
│                    └────────┬────────┘                                   │
│                             │                                            │
│                             ▼                                            │
│                    ┌─────────────────┐                                   │
│                    │     TEATRO      │                                   │
│                    │ (impress.js +   │                                   │
│                    │  blockly-       │                                   │
│                    │  runtime)       │                                   │
│                    └─────────────────┘                                   │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

## Dependencias Externas

| Dependencia | Versión | Instalación |
|-------------|---------|-------------|
| Node.js | ≥18 | `brew install node` o `nvm install 18` |
| Angular CLI | ≥19 | `npm install -g @angular/cli` |
| Blockly | ≥12 | Incluido en packages |

### Instalación del SDK

```bash
cd blockly-alephscript-sdk

# Instalar dependencias de todos los paquetes
npm run install:all

# Construir todos los paquetes
npm run build:all

# Ejecutar editor en desarrollo
npm run dev:ui
```

## Bloques Disponibles

El SDK proporciona 6 categorías de bloques:

| Categoría | Bloques | Uso en Scriptorium |
|-----------|---------|-------------------|
| **Bot** | Crear, configurar, acciones | Agentes del Teatro |
| **Channel** | Conectar, gestionar canales | Comunicación ARG |
| **Message** | Enviar, recibir, filtrar | Eventos de obra |
| **Room** | Crear, navegar salas | Escenas del Teatro |
| **Orchestrator** | Gestionar procesos, workflows | Monomito/BOE |
| **Format** | Formatear datos, plantillas | Presentación |

### Propuesta: Paletas por Paradigma FIA

Cada paradigma de `as-gym` puede tener su propia paleta de bloques:

| Paradigma FIA | Paleta Blockly | Bloques Específicos |
|---------------|----------------|---------------------|
| `logica/` | Logic+ | Proposiciones, inferencia, tablas de verdad |
| `conexionista/` | Neural | Capas, activación, entrenamiento |
| `sbr/` | Rules | IF-THEN, condiciones, acciones |
| `sbc/` | Cases | Recuperar, adaptar, validar casos |
| `simbolica/` | Symbols | Marcos, redes semánticas, herencia |
| `gramaticas/` | Grammar | Parsers, reglas BNF, tokenizers |

## Supuestos y Gaps

### Supuestos

1. El Teatro actual (impress.js) puede cargar scripts JavaScript adicionales
2. Los actores en `actores.json` pueden tener un campo `rutina` con código
3. El runtime de Blockly puede ejecutarse en navegador sin backend

### Gaps Identificados

| Gap | Descripción | Prioridad |
|-----|-------------|-----------|
| G1 | Teatro no tiene soporte para ejecutar rutinas JS | Must |
| G2 | No hay campo `rutina` en schema de actores.json | Must |
| G3 | Paletas de FIA no existen (solo bloques genéricos) | Should |
| G4 | Falta integración Socket.IO con network-sdk | Could |
| G5 | Editor Blockly no es standalone (requiere Angular) | Could |

### Riesgos

| Riesgo | Probabilidad | Impacto | Mitigación |
|--------|--------------|---------|------------|
| Complejidad de Angular | Media | Medio | Empezar con embed iframe |
| Blockly runtime pesado | Baja | Alto | Lazy loading, web workers |
| Conflicto con impress.js | Baja | Medio | Sandboxing de scripts |
| Paradigmas FIA incompletos | Media | Bajo | Empezar con SBR (reglas) |

---

## Referencias

- Blockly Core: https://developers.google.com/blockly
- Angular: https://angular.io
- Plugin Teatro: `.github/plugins/teatro/`
- Plugin AGENT_CREATOR: `.github/plugins/agent-creator/`
- Submódulo as-gym: `as-gym/alephscript/src/FIA/`
