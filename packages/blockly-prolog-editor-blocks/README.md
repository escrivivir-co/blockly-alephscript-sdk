# @anthropic/blockly-prolog-editor-blocks

Blockly blocks for **MCPPrologServer** - Prolog reasoning and knowledge base management via MCP.

## Overview

This package provides visual programming blocks for SWI-Prolog integration through the Model Context Protocol (MCP). It enables:

- **Session Management**: Create, list, and destroy isolated Prolog sessions
- **Query Execution**: Execute Prolog queries with full backtracking support
- **Knowledge Base**: Assert facts, consult files, load/save rules from database
- **Templates**: Access local and SDK templates for rapid prototyping
- **IoT Integration**: Telemetry status for sensor-based reasoning (SBR)

## Installation

```bash
npm install @anthropic/blockly-prolog-editor-blocks
```

## Block Categories

### 1. Sessions (4 blocks)
- `prolog_create_session` - Create isolated Prolog session
- `prolog_list_sessions` - List all active sessions
- `prolog_destroy_session` - Destroy a session
- `prolog_get_session_resource` - Get session state resource

### 2. Queries (3 blocks)
- `prolog_query` - Execute Prolog query with bindings
- `prolog_assert_fact` - Add dynamic fact to session
- `prolog_query_with_context` - Query with resource context

### 3. Knowledge Base (4 blocks)
- `prolog_consult_file` - Load .pl/.brain.pl file
- `prolog_load_rules_from_db` - Load rules from SQLite
- `prolog_save_rule_to_db` - Persist rule to SQLite
- `prolog_get_rules_resource` - Get rules catalog resource

### 4. Templates (4 blocks)
- `prolog_get_templates` - Get local template catalog
- `prolog_list_sdk_templates` - List SDK templates
- `prolog_get_sdk_template_content` - Get SDK template content
- `prolog_get_templates_resource` - Get templates resource

### 5. Telemetry (2 blocks)
- `prolog_get_telemetry_status` - Get IoT telemetry status
- `prolog_get_telemetry_resource` - Get telemetry resource

## Usage

```typescript
import * as Blockly from 'blockly';
import { registerPrologBlocks, prologToolboxConfig } from '@anthropic/blockly-prolog-editor-blocks';

// Register all blocks and generators
registerPrologBlocks();

// Use toolbox configuration
const workspace = Blockly.inject('blocklyDiv', {
  toolbox: {
    contents: [
      ...otherCategories,
      ...prologToolboxConfig
    ]
  }
});
```

## MCP Server Details

| Property | Value |
|----------|-------|
| Server | MCPPrologServer |
| Port | 3006 |
| Transport | stdio |
| Backend | SWI-Prolog |
| Persistence | SQLite via PrologEditor Backend (port 8000) |

## API Surface

| Type | Count | Description |
|------|-------|-------------|
| Tools | 12 | MCP tool invocations |
| Resources | 6 | Read-only state URIs |
| Prompts | 8 | Guided workflows |

## Related Epics

- PROLOG-DRY-1.0.0 - Tipado DRY completo
- SCRIPT-2.3.0 - Prolog MCP Server Integration
- TEATRO-PROLOG-1.0.0 - Teatro + Prolog integration

## License

AIPL v1.0 - Aleph Scriptorium
