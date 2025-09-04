# Iteración 002: Implementación del Adaptador MultiUI GameManager

## Estado del Progreso
- [x] Fase 1: De dónde venimos
- [ ] Fase 2: Dónde queremos ir
- [ ] Fase 3: Opciones para ir
- [ ] Fase 4: Vamos (Ejecución)
- [ ] Fase 5: A dónde hemos llegado

---

## Fase 1: De dónde venimos

### Contexto Previo
✅ **Blockly AlephScript SDK completamente funcional**
- `blockly-alephscript-blocks`: Librería de bloques personalizados (Bot, Channel, Message, Room, Orchestrator, Format)
- `blockly-gamify-ui`: Entorno de diseño visual Angular (puerto 4200)
- `blockly-runtime-gamify-ui`: Entorno de ejecución Angular (puerto 5000)
- Scripts de postinstall configurados
- Sistema de configuración automática con templates

### Limitaciones Identificadas
- El MultiUIGameManager no tiene adaptador para Blockly
- Las dos UIs de Blockly no están integradas con el sistema de gamificación
- No hay comunicación Socket.IO entre Blockly y el ecosystem AlephScript

### Fundamentos
- MultiUIGameManager existente en `state-machine-mcp-driver/src/ui/MultiUIGameManager.ts`
- Socket.IO server funcionando en `socket-gym/ws-server/`
- Referencia de cliente AlephScript en `threejs-gamify-ui`

## Fase 2: Dónde queremos ir

### Objetivo Principal
Implementar el `BlocklyAlephScriptAdapter` en el MultiUIGameManager para integrar ambos entornos Blockly:
1. **Design Environment** (puerto 4200) - Para crear proyectos visuales
2. **Runtime Environment** (puerto 5000) - Para ejecutar proyectos

### Criterios de Éxito
- ✅ Adaptador integrado correctamente en MultiUIGameManager
- ✅ Ambos entornos Blockly iniciados desde el GameManager
- ✅ Proyectos creados en Design transferidos a Runtime
- ✅ Ejecución de proyectos AlephScript funcionando
- ✅ Socket.IO events flowing correctamente
- ✅ xplus1-app example funcionando end-to-end

### Impacto Esperado
- Integración completa del ecosistema Blockly con AlephScript
- Flujo de trabajo Design → Runtime → Execution funcionando
- Base sólida para desarrollo de aplicaciones visuales AlephScript

## Fase 3: Opciones para ir

### Opción A: Integración Directa
**Ventajas**: Implementación rápida, control total
**Riesgos**: Acoplamiento fuerte, mantenimiento complejo
**Decisión**: ❌ No recomendada

### Opción B: Adaptador Modular (ELEGIDA)
**Ventajas**: Separación de responsabilidades, extensible, testeable
**Riesgos**: Complejidad inicial ligeramente mayor
**Decisión**: ✅ **SELECCIONADA**

### Opción C: Servicio Separado
**Ventajas**: Independencia total
**Riesgos**: Overhead de comunicación, complejidad de despliegue
**Decisión**: ❌ Demasiado complejo para esta iteración

## Fase 4: Vamos (Ejecución)

### 4.1 Análisis del MultiUIGameManager Existente
- [ ] Revisar estructura actual y interfaces
- [ ] Identificar patrones de otros adaptadores
- [ ] Documentar API requerida

### 4.2 Implementación del Adaptador Base
- [ ] Crear `BlocklyAlephScriptAdapter` class
- [ ] Implementar interfaz `UIGameInterface`
- [ ] Configurar gestión de procesos (puertos 4200 y 5000)

### 4.3 Integración Socket.IO
- [ ] Conectar con servidor `socket-gym/ws-server/`
- [ ] Implementar namespaces `/blockly-design` y `/blockly-runtime`
- [ ] Configurar eventos bidireccionales

### 4.4 Implementar Transferencia Design → Runtime
- [ ] API para exportar proyectos desde Design UI
- [ ] API para importar proyectos en Runtime UI
- [ ] Validación de proyectos antes de ejecución

### 4.5 Testing con xplus1-app
- [ ] Usar template `examples/xplus1-app/xplus1-config.json`
- [ ] Verificar flujo completo end-to-end
- [ ] Validar eventos Socket.IO

### 4.6 Documentación
- [ ] Actualizar README del state-machine-mcp-driver
- [ ] Crear guía de uso específica
- [ ] Documentar APIs del adaptador

## Fase 5: A dónde hemos llegado
*[Se completará durante la ejecución]*

---

## Metadatos
- Fecha Inicio: 2025-09-04
- Fecha Fin: [PENDIENTE]
- Responsable: GitHub Copilot Agent
- Estado: En Progreso
- Confianza: 8/10
- Prioridad: Alta

## Referencias Técnicas
- **Base Path**: `/e/LAB_AGOSTO/ORACLE_HALT_ALEPH_VERSION/`
- **Target**: `state-machine-mcp-driver/src/ui/MultiUIGameManager.ts`
- **Design UI**: `http://localhost:4200`
- **Runtime UI**: `http://localhost:5000`
- **Socket.IO**: `ws://localhost:3000/blockly-*`
