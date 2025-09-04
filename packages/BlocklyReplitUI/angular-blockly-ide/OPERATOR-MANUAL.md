# 📚 Manual del Operador - Angular Blockly IDE

## Tabla de Contenidos

1. [Introducción](#introducción)
2. [Arquitectura del Sistema](#arquitectura-del-sistema)
3. [Instalación y Configuración](#instalación-y-configuración)
4. [Crear Nuevos Project Packs](#crear-nuevos-project-packs)
5. [Desarrollo de Toolboxes](#desarrollo-de-toolboxes)
6. [Implementación de Generadores](#implementación-de-generadores)
7. [Desarrollo de Runtime Classes](#desarrollo-de-runtime-classes)
8. [Gestión de Proyectos Demo](#gestión-de-proyectos-demo)
9. [Debugging y Resolución de Problemas](#debugging-y-resolución-de-problemas)
10. [Mantenimiento y Actualizaciones](#mantenimiento-y-actualizaciones)

## Introducción

El Angular Blockly IDE es un entorno de desarrollo visual profesional que permite crear aplicaciones mediante programación por bloques. El sistema soporta **Project Packs** modulares que incluyen toolboxes personalizadas, generadores JavaScript y proyectos de demostración.

### Características Principales

- ✅ **Visual Programming**: Interfaz drag-and-drop con Blockly
- ✅ **Monaco Editor**: Editor de código profesional con IntelliSense
- ✅ **Debug System**: Breakpoints, variables, call stack estilo VS Code
- ✅ **Project Packs**: Sistema modular de toolboxes y generadores
- ✅ **Real-time Execution**: Ejecución segura de código JavaScript
- ✅ **Socket.io Integration**: Comunicación en tiempo real

## Arquitectura del Sistema

### Estructura de Directorios

```
angular-blockly-ide/
├── src/
│   ├── app/
│   │   ├── blocks/                    # Generadores TypeScript
│   │   │   ├── bot-chat-blocks.ts     # Bloques personalizados
│   │   │   └── socket-blocks.ts       # Bloques Socket.io
│   │   ├── blockly-workspace/         # Componente Blockly
│   │   ├── monaco-editor/             # Componente Monaco
│   │   ├── debug/                     # Sistema de debug
│   │   └── app.ts                     # Componente principal
│   └── assets/                        # Recursos estáticos
│       ├── bot-chat-toolbox.json      # Definición toolbox
│       ├── bot-chat-runtime.js        # Runtime classes
│       ├── bot-chat-project.json      # Metadatos proyecto
│       ├── sample-bot-chat-project.xml # Proyecto demo
│       └── toolbox-config.json        # Toolbox por defecto
```

### Flujo de Datos

```mermaid
graph TB
    A[Usuario selecciona Project Pack] --> B[Carga project-config.json]
    B --> C[Carga Toolbox JSON]
    B --> D[Carga Generadores TS]
    B --> E[Carga Runtime JS]
    B --> F[Carga Proyecto Demo XML]
    C --> G[Reinicia Blockly Workspace]
    D --> H[Registra Bloques]
    E --> I[Inyecta Runtime en DOM]
    F --> J[Carga Bloques en Workspace]
    G --> K[IDE Listo con Nuevo Pack]
    H --> K
    I --> K
    J --> K
```

## Instalación y Configuración

### Requisitos Previos

- Node.js 18+ y npm 9+
- Angular CLI 17+
- TypeScript 5+

### Instalación

```bash
# 1. Clonar repositorio
git clone <repository-url>
cd angular-blockly-ide

# 2. Instalar dependencias
npm install

# 3. Ejecutar en desarrollo
npm start

# 4. Abrir navegador
# http://localhost:5000
```

### Configuración Inicial

El IDE incluye dos project packs por defecto:
- **Default Toolbox**: Bloques estándar de Blockly
- **Bot Chat System**: Bloques especializados para Socket.io

## Crear Nuevos Project Packs

### Paso 1: Crear Archivo de Configuración

Crea un nuevo archivo en `/src/assets/` con el patrón `{nombre-pack}.json`:

```json
{
  "name": "Mi Nuevo Pack",
  "description": "Descripción del pack personalizado",
  "version": "1.0.0",
  "author": "Tu Nombre",
  "created": "2025-01-21T12:00:00Z",
  "tags": ["tag1", "tag2"],
  "toolbox": "mi-toolbox.json",
  "blocks": "mi-blocks.ts",
  "runtime": "mi-runtime.js",
  "workspace": "mi-proyecto-demo.xml",
  "features": [
    "Característica 1",
    "Característica 2"
  ],
  "instructions": {
    "setup": ["Paso 1", "Paso 2"],
    "execution": ["Ejecutar 1", "Ejecutar 2"],
    "testing": ["Probar 1", "Probar 2"]
  },
  "configuration": {
    "clavesDeConfiguracion": "valores"
  }
}
```

### Paso 2: Registrar en la UI

Edita `/src/app/app.ts` y agrega tu pack:

```typescript
availableProjectPacks = [
  { id: 'default', name: 'Default Toolbox', description: '...' },
  { id: 'bot-chat-project', name: 'Bot Chat System', description: '...' },
  { id: 'mi-nuevo-pack', name: 'Mi Nuevo Pack', description: '...' }  // ← NUEVO
];
```

## Desarrollo de Toolboxes

### Estructura de una Toolbox

Las toolboxes se definen en archivos JSON con esta estructura:

```json
{
  "kind": "categoryToolbox",
  "contents": [
    {
      "kind": "category",
      "name": "Mi Categoría",
      "colour": "#4A90E2",
      "contents": [
        {"kind": "block", "type": "mi_bloque_personalizado"},
        {
          "kind": "block",
          "type": "mi_bloque_con_inputs",
          "inputs": {
            "TEXT": {"block": {"type": "text", "fields": {"TEXT": "Valor por defecto"}}}
          }
        }
      ]
    }
  ]
}
```

### Categorías Recomendadas

```json
{
  "kind": "category",
  "name": "🎯 Mi Sistema",     # Emoji + nombre descriptivo
  "colour": "#4A90E2",         # Color único por categoría
  "contents": [
    // Bloques ordenados por complejidad
    {"kind": "block", "type": "crear_objeto"},
    {"kind": "block", "type": "configurar_objeto"}, 
    {"kind": "block", "type": "ejecutar_accion"}
  ]
}
```

### Colores Sugeridos

- 🔴 **Acciones**: `#E74C3C` (rojo)
- 🔵 **Datos**: `#3498DB` (azul)
- 🟢 **Eventos**: `#2ECC71` (verde)
- 🟡 **Control**: `#F1C40F` (amarillo)
- 🟣 **Funciones**: `#9B59B6` (morado)
- 🟠 **Conexiones**: `#E67E22` (naranja)

## Implementación de Generadores

### Estructura de un Archivo de Generadores

Crea un archivo `/src/app/blocks/{nombre}-blocks.ts`:

```typescript
import * as Blockly from 'blockly/core';
import { javascriptGenerator, Order } from 'blockly/javascript';

// ============================
// DEFINICIÓN DE BLOQUES
// ============================

Blockly.Blocks['mi_bloque'] = {
  init: function() {
    this.appendValueInput("INPUT_NAME")
        .setCheck("String")                    # Tipo de conexión
        .appendField("mi acción");             # Texto del bloque
    
    this.appendStatementInput("STATEMENTS")
        .setCheck(null)
        .appendField("hacer");
    
    this.setOutput(true, "MiTipo");           # Produce output
    this.setPreviousStatement(true, null);    # Acepta conexión anterior
    this.setNextStatement(true, null);        # Permite conexión siguiente
    
    this.setColour("#4A90E2");               # Color del bloque
    this.setTooltip("Descripción del bloque");
    this.setHelpUrl("https://docs.ejemplo.com");
  }
};

// ============================
// GENERADORES JAVASCRIPT
// ============================

javascriptGenerator.forBlock['mi_bloque'] = function(block, generator) {
  // Obtener valores de inputs
  const inputValue = generator.valueToCode(block, 'INPUT_NAME', Order.ATOMIC) || '""';
  const statements = generator.statementToCode(block, 'STATEMENTS');
  
  // Generar código JavaScript
  const code = `miObjeto.accion(${inputValue});\n${statements}`;
  
  // Retornar según tipo de bloque
  return code;                    // Para statement blocks
  // return [code, Order.NONE];   // Para value blocks
};
```

### Tipos de Bloques

#### 1. Value Blocks (Producen Valores)
```typescript
Blockly.Blocks['obtener_valor'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("obtener valor");
    this.setOutput(true, "String");  // ← Produce output
    this.setColour("#3498DB");
  }
};

javascriptGenerator.forBlock['obtener_valor'] = function(block, generator) {
  const code = 'obtenerValor()';
  return [code, Order.FUNCTION_CALL];  // ← Return array con orden
};
```

#### 2. Statement Blocks (Ejecutan Acciones)
```typescript
Blockly.Blocks['ejecutar_accion'] = {
  init: function() {
    this.appendValueInput("PARAMETRO")
        .appendField("ejecutar");
    this.setPreviousStatement(true, null);  // ← Acepta anterior
    this.setNextStatement(true, null);      // ← Permite siguiente
    this.setColour("#E74C3C");
  }
};

javascriptGenerator.forBlock['ejecutar_accion'] = function(block, generator) {
  const param = generator.valueToCode(block, 'PARAMETRO', Order.ATOMIC);
  return `ejecutarAccion(${param});\n`;    // ← Return string
};
```

#### 3. Container Blocks (Contienen Otros Bloques)
```typescript
Blockly.Blocks['contenedor'] = {
  init: function() {
    this.appendStatementInput("CONTENIDO")
        .appendField("contenedor");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#9B59B6");
  }
};

javascriptGenerator.forBlock['contenedor'] = function(block, generator) {
  const statements = generator.statementToCode(block, 'CONTENIDO');
  return `{\n${statements}}\n`;
};
```

### Importación de Generadores

En `/src/app/blockly-workspace/blockly-workspace.component.ts`:

```typescript
import '../blocks/mi-blocks';  // ← Importa automáticamente
```

## Desarrollo de Runtime Classes

### Estructura de Runtime

Crea un archivo `/src/assets/{nombre}-runtime.js`:

```javascript
// =======================================
// RUNTIME CLASSES PARA MI SISTEMA
// =======================================

/**
 * Clase principal del sistema
 */
class MiSistema {
  constructor(configuracion) {
    this.config = configuracion;
    this.estado = 'inicializado';
    console.log('✅ Mi Sistema inicializado');
  }

  accion(parametro) {
    console.log(`🔄 Ejecutando acción: ${parametro}`);
    return `Resultado: ${parametro}`;
  }

  // Métodos adicionales...
}

/**
 * Clase de utilidades
 */
class MiUtilidad {
  static procesar(datos) {
    return datos.map(item => item.toUpperCase());
  }
}

// =======================================
// SETUP GLOBAL
// =======================================

// Carga de dependencias externas si es necesario
if (typeof algunaLibreria === 'undefined') {
  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/alguna-libreria/dist/libreria.min.js';
  script.onload = () => console.log('📦 Librería externa cargada');
  document.head.appendChild(script);
}

// Hacer clases disponibles globalmente
window.MiSistema = MiSistema;
window.MiUtilidad = MiUtilidad;

console.log('🚀 Runtime de Mi Sistema cargado exitosamente!');
```

### Integración con Monaco IntelliSense

Para habilitar autocompletado en Monaco Editor, agrega definiciones TypeScript:

```javascript
// En el runtime, después de cargar las clases
if (typeof monaco !== 'undefined') {
  const definiciones = \`
declare class MiSistema {
  constructor(configuracion: any);
  accion(parametro: string): string;
  estado: string;
}

declare class MiUtilidad {
  static procesar(datos: string[]): string[];
}
\`;

  monaco.languages.typescript.javascriptDefaults.addExtraLib(
    definiciones,
    'mi-sistema-runtime.d.ts'
  );
  
  console.log('🧠 IntelliSense configurado para Mi Sistema');
}
```

## Gestión de Proyectos Demo

### Crear un Proyecto Demo

#### Paso 1: Diseñar en el IDE
1. Cargar tu toolbox personalizada
2. Crear proyecto con bloques de ejemplo
3. Probar que genere código correcto
4. Verificar que se ejecute sin errores

#### Paso 2: Exportar Workspace
```typescript
// En la consola del navegador
const workspace = Blockly.getMainWorkspace();
const xml = Blockly.Xml.workspaceToDom(workspace);
const xmlText = Blockly.utils.xml.domToText(xml);
console.log(xmlText);  // Copiar este contenido
```

#### Paso 3: Crear Archivo XML
Guarda el contenido en `/src/assets/mi-proyecto-demo.xml`:

```xml
<xml xmlns="https://developers.google.com/blockly/xml">
  <variables>
    <variable id="mi_variable">miVariable</variable>
  </variables>
  <block type="mi_bloque" id="bloque_principal" x="50" y="50">
    <value name="INPUT_NAME">
      <block type="text" id="texto_ejemplo">
        <field name="TEXT">Hola Mundo</field>
      </block>
    </value>
    <statement name="STATEMENTS">
      <!-- Bloques anidados aquí -->
    </statement>
  </block>
</xml>
```

### Proyectos Demo Complejos

Para proyectos con múltiples funcionalidades:

```xml
<xml xmlns="https://developers.google.com/blockly/xml">
  <!-- Variables del proyecto -->
  <variables>
    <variable id="sistema">miSistema</variable>
    <variable id="datos">misDatos</variable>
  </variables>
  
  <!-- Bloque principal de inicialización -->
  <block type="variables_set" id="init" x="50" y="50">
    <field name="VAR">miSistema</field>
    <value name="VALUE">
      <block type="mi_sistema_crear">
        <value name="CONFIG">
          <block type="text">
            <field name="TEXT">configuración inicial</field>
          </block>
        </value>
      </block>
    </value>
    
    <!-- Cadena de acciones -->
    <next>
      <block type="mi_sistema_configurar">
        <!-- Más bloques... -->
      </block>
    </next>
  </block>
</xml>
```

## Debugging y Resolución de Problemas

### Logs de Desarrollo

El sistema incluye logging detallado:

```javascript
// En la consola del navegador verás:
🚀 Loading project pack: Mi Nuevo Pack
📦 Toolbox loaded: mi-toolbox.json  
🔧 Loading custom blocks from mi-blocks.ts...
✅ Custom blocks loaded successfully
⚙️ Loading runtime support from mi-runtime.js...
✅ Runtime support loaded successfully
✅ Project pack "Mi Nuevo Pack" loaded successfully
```

### Problemas Comunes

#### 1. Toolbox No Se Carga
```bash
❌ Error: Failed to load toolbox: mi-toolbox.json
```

**Solución**: Verificar que el archivo existe en `/src/assets/` y tiene JSON válido.

#### 2. Bloques No Aparecen
```bash
✅ Toolbox loaded but blocks not showing
```

**Solución**: Verificar que los bloques están definidos en el archivo TypeScript y importados correctamente.

#### 3. Generación de Código Falla
```bash
❌ TypeError: Cannot read properties of undefined
```

**Solución**: Revisar que todos los `generator.valueToCode()` y `generator.statementToCode()` usen los nombres correctos de inputs.

#### 4. Runtime No Se Carga
```bash
❌ Failed to load runtime support
```

**Solución**: Verificar sintaxis JavaScript y que las clases se exporten a `window`.

### Herramientas de Debug

#### Debug Console en el IDE
- **Variables**: Inspeccionar estado en tiempo real
- **Call Stack**: Ver secuencia de ejecución
- **Breakpoints**: Pausar en líneas específicas
- **Console**: Evaluar expresiones

#### Consola del Navegador
```javascript
// Inspeccionar workspace
Blockly.getMainWorkspace().getAllBlocks();

// Ver código generado
javascriptGenerator.workspaceToCode(Blockly.getMainWorkspace());

// Verificar clases runtime
window.MiSistema;
window.MiUtilidad;
```

## Mantenimiento y Actualizaciones

### Versionado de Project Packs

Mantén control de versiones en los metadatos:

```json
{
  "version": "1.2.0",
  "changelog": [
    "v1.2.0: Agregado soporte para nuevas funciones",
    "v1.1.0: Mejorado rendimiento de runtime",
    "v1.0.0: Versión inicial"
  ]
}
```

### Migración de Proyectos

Si cambias la estructura de bloques, incluye lógica de migración:

```typescript
// En blockly-workspace.component.ts
private migrateProject(xmlContent: string, fromVersion: string): string {
  if (fromVersion === '1.0.0') {
    // Reemplazar bloques obsoletos
    xmlContent = xmlContent.replace(/bloque_viejo/g, 'bloque_nuevo');
  }
  return xmlContent;
}
```

### Backup y Restauración

Los proyectos se guardan automáticamente en `localStorage`. Para backup manual:

```javascript
// Exportar todos los proyectos
const allProjects = {};
for (let i = 0; i < localStorage.length; i++) {
  const key = localStorage.key(i);
  if (key.startsWith('blockly-project-')) {
    allProjects[key] = JSON.parse(localStorage.getItem(key));
  }
}
console.log(JSON.stringify(allProjects, null, 2));
```

### Optimización de Rendimiento

1. **Lazy Loading**: Cargar runtime solo cuando se necesite
2. **Caching**: Cachear toolboxes en localStorage
3. **Minificación**: Minificar runtime files para producción
4. **Code Splitting**: Separar generadores por funcionalidad

### Testing de Project Packs

```typescript
// Test básico en consola
describe('Mi Project Pack', () => {
  test('carga correctamente', async () => {
    await loadProjectPack('mi-nuevo-pack');
    expect(window.MiSistema).toBeDefined();
  });
  
  test('genera código válido', () => {
    const code = generateJavaScript();
    expect(() => new Function(code)).not.toThrow();
  });
});
```

---

## 🎯 Inicio Rápido

### Para Crear Tu Primer Project Pack:

1. **Copia los archivos de ejemplo**:
   ```bash
   cp bot-chat-project.json mi-pack.json
   cp bot-chat-toolbox.json mi-toolbox.json
   cp bot-chat-blocks.ts ../app/blocks/mi-blocks.ts
   cp bot-chat-runtime.js mi-runtime.js
   ```

2. **Edita los archivos** con tu lógica personalizada

3. **Registra en la UI** agregando a `availableProjectPacks`

4. **Prueba en el navegador** con `🤖 Load Mi Pack`

5. **Debug** usando las herramientas integradas

¡Tu nuevo project pack estará listo para usar! 🚀

---

**📞 Soporte**: Para problemas técnicos, revisar los logs de la consola del navegador y utilizar las herramientas de debug integradas en el IDE.