# Blockly MCP Mesh SDK Blocks

> Bloques Blockly para gestión visual de servidores MCP y configuración de escenas.

## Descripción

Este paquete proporciona bloques Blockly para diseñar flujos de orquestación de servidores MCP basándose en la API del `MCPLauncherServer`. Permite a usuarios configurar escenas visuales donde pueden:

- Lanzar y parar servidores MCP
- Configurar health checks
- Diseñar flujos de inicialización de stack
- Verificar disponibilidad de puertos
- Generar configuraciones VS Code

## Instalación

```bash
npm install blockly-mcp-mesh-sdk-blocks
```

## Categorías de Bloques

| Categoría | Bloques | Descripción |
|-----------|---------|-------------|
| **🚀 Launcher** | `mcp_launch_server`, `mcp_launch_all`, `mcp_stop_server`, `mcp_restart_server` | Control de ciclo de vida de servidores |
| **📊 Status** | `mcp_get_status`, `mcp_health_check` | Monitoreo y health checks |
| **🔌 Ports** | `mcp_check_port`, `mcp_server_port` | Gestión de puertos |
| **🎬 Scenes** | `mcp_scene`, `mcp_scene_step`, `mcp_scene_condition` | Configuración de escenas |
| **⚙️ Config** | `mcp_server_config`, `mcp_generate_vscode_config` | Configuración de servidores |
| **📦 Servers** | `mcp_server_devops`, `mcp_server_prolog`, `mcp_server_aaia`, ... | Servidores predefinidos |

## Uso

```typescript
import { initMCPMeshBlocks, MCP_MESH_TOOLBOX } from 'blockly-mcp-mesh-sdk-blocks';

// Inicializar bloques
initMCPMeshBlocks();

// Usar toolbox en workspace
const workspace = Blockly.inject('blocklyDiv', {
  toolbox: MCP_MESH_TOOLBOX
});
```

## Integración con blockly-runtime-gamify-ui

Este paquete está diseñado para integrarse con `blockly-runtime-gamify-ui`, donde los bloques generan código ejecutable que invoca la API REST del MCPLauncherServer.

```typescript
// En blockly-runtime-gamify-ui
import { registerMCPMeshGenerators } from 'blockly-mcp-mesh-sdk-blocks/generators';
import { javascriptGenerator } from 'blockly/javascript';

registerMCPMeshGenerators(javascriptGenerator);
```

## Servidores MCP Soportados

| Server ID | Puerto | Descripción |
|-----------|--------|-------------|
| `devops-mcp-server` | 3003 | DevOps automation |
| `prolog-mcp-server` | 3006 | Prolog queries |
| `aaia-mcp-server` | 3007 | AAIA FIAs runtime |
| `typed-prompt-mcp-server` | 3020 | TypedPrompt validation |
| `launcher-server` | 3050 | Server orchestration |
| `state-machine-server` | 3004 | X+1 state machine |
| `wiki-mcp-browser` | 3002 | Wikipedia browsing |

## Licencia

MIT
