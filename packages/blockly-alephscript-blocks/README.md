# Blockly AlephScript Blocks

Una librería de bloques personalizados de Blockly diseñada específicamente para el ecosistema AlephScript. Proporciona una interfaz de programación visual para crear bots, sistemas de comunicación, orquestación de procesos y manejo de mensajería basados en Socket.IO.

## 🎯 Propósito

Esta librería permite a los desarrolladores crear aplicaciones AlephScript utilizando programación visual mediante bloques de Blockly, eliminando la necesidad de escribir código JavaScript manualmente para casos de uso comunes como bots de chat, sistemas de mensajería y orquestación de procesos.

## 📦 Instalación

```bash
npm install blockly-alephscript-blocks
```

## 🚀 Uso Básico

```javascript
import { initializeAlephScriptBlocks } from 'blockly-alephscript-blocks';
import * as Blockly from 'blockly';

// Inicializar los bloques personalizados
initializeAlephScriptBlocks();

// Crear workspace de Blockly
const workspace = Blockly.inject('blocklyDiv', {
  toolbox: // Tu configuración de toolbox
});
```

## 🧩 Bloques Disponibles

### Bot Blocks (`bot-block.ts`)
Bloques para la creación y configuración de bots:
- **Bot Creation**: Crear instancias de bot con configuración básica
- **Bot Configuration**: Configurar propiedades del bot como nombre, descripción, etc.
- **Bot Actions**: Definir acciones que el bot puede realizar

### Channel Blocks (`channel-block.ts`)
Bloques para manejo de canales de comunicación:
- **Channel Connection**: Conectar a canales específicos
- **Channel Management**: Crear, unirse y salir de canales
- **Channel Events**: Manejar eventos de canal como joins, leaves, etc.

### Message Blocks (`message-block.ts`)
Bloques para procesamiento y manejo de mensajes:
- **Send Message**: Enviar mensajes a canales o usuarios específicos
- **Receive Message**: Capturar y procesar mensajes entrantes
- **Message Filtering**: Filtrar mensajes por criterios específicos
- **Message Formatting**: Formatear mensajes con diferentes estilos

### Room Blocks (`room-block.ts`)
Bloques para gestión de salas/rooms:
- **Room Creation**: Crear nuevas salas
- **Room Navigation**: Navegar entre diferentes salas
- **Room Events**: Manejar eventos de sala como usuarios que se unen/salen

### Orchestrator Blocks (`orchestrator-block.ts`)
Bloques para orquestación de procesos:
- **Process Management**: Iniciar, pausar y detener procesos
- **Event Coordination**: Coordinar eventos entre diferentes componentes
- **Workflow Definition**: Definir flujos de trabajo complejos

### Format Blocks (`format-block.ts`)
Bloques para formateo de datos y mensajes:
- **Text Formatting**: Formatear texto con diferentes estilos
- **Data Transformation**: Transformar datos entre diferentes formatos
- **Template Processing**: Procesar plantillas de mensajes

## 🛠️ Generadores JavaScript

La librería incluye generadores JavaScript correspondientes para cada categoría de bloques:

- `bot-generator.ts`: Genera código para funcionalidad de bots
- `channel-generator.ts`: Genera código para manejo de canales
- `message-generator.ts`: Genera código para procesamiento de mensajes
- `room-generator.ts`: Genera código para gestión de salas
- `orchestrator-generator.ts`: Genera código para orquestación
- `format-generator.ts`: Genera código para formateo

## 🧪 Testing

La librería incluye pruebas unitarias comprehensivas:

```bash
npm test
```

Las pruebas se encuentran en:
- `__tests__/index.test.ts`: Pruebas generales de la librería
- `__tests__/app-channel-node.test.ts`: Pruebas específicas de nodos de canal

## 📋 Toolbox

La librería proporciona una configuración de toolbox predefinida en `toolbox/alephscript-toolbox.ts` que organiza todos los bloques en categorías lógicas para facilitar su uso en el editor visual.

## 🏗️ Arquitectura

```
src/
├── index.ts                 # Punto de entrada principal
├── blocks/                  # Definiciones de bloques Blockly
│   ├── bot-block.ts
│   ├── channel-block.ts
│   ├── message-block.ts
│   ├── room-block.ts
│   ├── orchestrator-block.ts
│   └── format-block.ts
├── generators/javascript/   # Generadores de código JavaScript
│   ├── bot-generator.ts
│   ├── channel-generator.ts
│   ├── message-generator.ts
│   ├── room-generator.ts
│   ├── orchestrator-generator.ts
│   └── format-generator.ts
└── toolbox/                # Configuración del toolbox
    └── alephscript-toolbox.ts
```

## 🤝 Contribuir

1. Fork el repositorio
2. Crea una rama de feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Crea un Pull Request

## 📄 Licencia

Este proyecto está licenciado bajo los términos especificados en el archivo LICENSE del proyecto principal.

## 🔗 Enlaces Relacionados

- [Blockly](https://developers.google.com/blockly)
- [Socket.IO](https://socket.io/)
- [AlephScript SDK](../README.md)
