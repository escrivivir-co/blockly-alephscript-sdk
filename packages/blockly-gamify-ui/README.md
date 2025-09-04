# Blockly Gamify UI

Una aplicación Angular moderna que proporciona una interfaz de usuario avanzada para el editor visual de Blockly AlephScript. Permite cargar bloques personalizados de AlephScript, crear y editar proyectos visuales, y exportar el código generado para su uso en aplicaciones de producción.

## 🎯 Propósito

Esta aplicación sirve como el entorno de desarrollo integrado (IDE) visual para AlephScript, proporcionando una experiencia de usuario intuitiva para:

- **Edición Visual**: Interfaz drag-and-drop para construir lógica con bloques
- **Gestión de Proyectos**: Crear, abrir, guardar y organizar proyectos de Blockly
- **Exportación de Código**: Generar código JavaScript ejecutable desde diagramas visuales
- **Integración AlephScript**: Conexión directa con el ecosistema AlephScript via Socket.IO

## 🚀 Instalación y Configuración

### Requisitos Previos
- Node.js 18+ 
- Angular CLI 19+
- NPM o Yarn

### Instalación
```bash
cd packages/blockly-gamify-ui
npm install
```

### Desarrollo
```bash
npm start
# La aplicación estará disponible en http://localhost:4200
```

### Build de Producción
```bash
npm run build
# Los archivos se generarán en dist/
```

## 🏗️ Arquitectura de la Aplicación

```
src/
├── app/
│   ├── app.component.ts           # Componente raíz de la aplicación
│   ├── components/               # Componentes reutilizables
│   │   ├── iframe-viewer/        # Visor de instancias en iframe
│   │   └── instance-list/        # Lista y gestión de instancias
│   ├── models/                   # Interfaces y tipos TypeScript
│   │   └── interfaces.ts         # Definiciones de datos
│   └── services/                 # Servicios de Angular
│       ├── aleph-script.service.ts  # Comunicación con AlephScript
│       └── discovery.service.ts     # Descubrimiento de red
├── assets/                       # Recursos estáticos
├── styles.scss                   # Estilos globales de la aplicación
└── main.ts                      # Bootstrap de la aplicación
```

## 🧩 Componentes Principales

### App Component (`app.component.ts`)
Componente raíz que proporciona:
- **Toolbar Principal**: Navegación y acciones globales
- **Layout Responsivo**: Diseño adaptable a diferentes pantallas
- **Tema Material**: Integración con Angular Material

### Instance List Component (`instance-list.component.ts`)
Gestor principal de instancias que incluye:
- **Lista de Instancias**: Visualización de proyectos disponibles
- **Controles de Descubrimiento**: Escaneo automático y manual de la red
- **Estado de Conexión**: Monitoreo del estado de AlephScript
- **Acciones de Instancia**: Abrir, editar, eliminar proyectos

### Iframe Viewer Component (`iframe-viewer.component.ts`)
Visor integrado que proporciona:
- **Visualización Segura**: Renderizado de contenido en sandbox
- **Comunicación Bidireccional**: Intercambio de mensajes con el contenido
- **Redimensionado Adaptativo**: Ajuste automático al contenido

## 🔧 Servicios

### AlephScript Service (`aleph-script.service.ts`)
Servicio central de comunicación que maneja:
- **Conexión Socket.IO**: Establecimiento y mantenimiento de conexiones
- **Protocolo AlephScript**: Implementación del protocolo de comunicación
- **Gestión de Estado**: Sincronización de estado entre componentes
- **Eventos de Red**: Manejo de eventos de conexión/desconexión

### Discovery Service (`discovery.service.ts`)
Servicio de descubrimiento de red que proporciona:
- **Auto-Discovery**: Detección automática de instancias en la red
- **Escaneo Manual**: Búsqueda dirigida de servicios
- **Cache de Instancias**: Almacenamiento local de instancias conocidas
- **Monitoreo de Estado**: Verificación periódica de disponibilidad

## 🎨 Características de UI/UX

### Tema y Diseño
- **Material Design**: Implementación completa de Material Design
- **Responsive**: Diseño adaptable a desktop, tablet y móvil
- **Dark/Light Theme**: Soporte para temas claros y oscuros
- **Accesibilidad**: Cumplimiento de estándares WCAG

### Funcionalidades Interactivas
- **Drag & Drop**: Interfaz intuitiva para manipular bloques
- **Auto-Save**: Guardado automático de cambios
- **Undo/Redo**: Historial completo de acciones
- **Keyboard Shortcuts**: Atajos de teclado para acciones comunes

## ⚙️ Configuración

### Configuración de AlephScript
```typescript
// configs/UI_TERRA_RED_BOT.ts
export const ALEPH_CONFIG = {
  serverUrl: 'ws://localhost:3000',
  autoReconnect: true,
  reconnectAttempts: 5,
  reconnectDelay: 1000
};
```

### Variables de Entorno
```bash
# .env
ALEPH_SERVER_URL=ws://localhost:3000
ENABLE_AUTO_DISCOVERY=true
DISCOVERY_INTERVAL=30000
```

## 🧪 Testing

### Ejecutar Pruebas
```bash
npm test        # Pruebas unitarias con Jest
npm run e2e     # Pruebas end-to-end con Cypress
npm run lint    # Análisis estático de código
```

### Estructura de Pruebas
```
src/
├── app/
│   ├── **/*.spec.ts        # Pruebas unitarias de componentes
│   └── **/*.e2e-spec.ts    # Pruebas end-to-end
└── test/
    ├── fixtures/           # Datos de prueba
    └── helpers/           # Utilidades de testing
```

## 📦 Build y Deployment

### Build de Desarrollo
```bash
npm run build:dev
```

### Build de Producción
```bash
npm run build:prod
# Genera archivos optimizados en dist/
```

### Docker Support
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist/ ./dist/
EXPOSE 4200
CMD ["npm", "start"]
```

## 🔌 Integración con Blockly AlephScript Blocks

Esta aplicación está diseñada para trabajar estrechamente con el paquete `blockly-alephscript-blocks`:

```javascript
// Integración automática de bloques
import { initializeAlephScriptBlocks } from 'blockly-alephscript-blocks';

// Los bloques se cargan automáticamente al inicializar la aplicación
initializeAlephScriptBlocks();
```

## 🚀 Funcionalidades Avanzadas

### Exportación de Proyectos
- **JavaScript Vanilla**: Código JavaScript puro
- **TypeScript**: Con tipado completo de AlephScript
- **JSON Config**: Configuración exportable para sistemas externos

### Importación de Proyectos
- **Formatos Múltiples**: JSON, XML, y archivos de proyecto legacy
- **Validación Automática**: Verificación de integridad y compatibilidad
- **Migración Asistida**: Conversión automática de versiones anteriores

## 🤝 Contribuir

1. Fork el repositorio
2. Crea una rama de feature (`git checkout -b feature/mejora-ui`)
3. Realiza tus cambios con pruebas incluidas
4. Ejecuta las pruebas (`npm test`)
5. Commit tus cambios (`git commit -am 'Mejorar interfaz de usuario'`)
6. Push a la rama (`git push origin feature/mejora-ui`)
7. Crea un Pull Request

## 📄 Licencia

Este proyecto está licenciado bajo los términos especificados en el archivo LICENSE del proyecto principal.

## 🔗 Enlaces Relacionados

- [Angular](https://angular.io/)
- [Angular Material](https://material.angular.io/)
- [Blockly AlephScript Blocks](../blockly-alephscript-blocks/README.md)
- [Socket.IO](https://socket.io/)
