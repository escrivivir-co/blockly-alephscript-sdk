/**
 * Session Management Blocks for MCPPrologServer
 * 
 * Blocks for creating, listing, and destroying isolated Prolog sessions.
 * Each session maintains its own knowledge base and fact store.
 */

import * as Blockly from 'blockly';

/**
 * Block: prolog_create_session
 * Creates a new isolated Prolog session with optional template.
 */
export const prologCreateSessionBlock: Blockly.BlockDefinition = {
  type: 'prolog_create_session',
  message0: '🧠 Create Prolog session %1 with template %2',
  args0: [
    {
      type: 'input_value',
      name: 'SESSION_ID',
      check: 'String'
    },
    {
      type: 'input_value',
      name: 'TEMPLATE',
      check: 'String'
    }
  ],
  output: 'PrologSession',
  colour: 160,
  tooltip: 'Create a new isolated Prolog session. Optional template to pre-load.',
  helpUrl: 'https://github.com/escrivivir-co/aleph-scriptorium/blob/main/MCPGallery/mcp-mesh-sdk/src/MCPPrologServer.ts'
};

/**
 * Block: prolog_create_session_simple
 * Creates a session without template (simpler version).
 */
export const prologCreateSessionSimpleBlock: Blockly.BlockDefinition = {
  type: 'prolog_create_session_simple',
  message0: '🧠 Create Prolog session %1',
  args0: [
    {
      type: 'input_value',
      name: 'SESSION_ID',
      check: 'String'
    }
  ],
  output: 'PrologSession',
  colour: 160,
  tooltip: 'Create a new isolated Prolog session.',
  helpUrl: ''
};

/**
 * Block: prolog_list_sessions
 * Lists all active Prolog sessions.
 */
export const prologListSessionsBlock: Blockly.BlockDefinition = {
  type: 'prolog_list_sessions',
  message0: '📋 List all Prolog sessions',
  output: 'Array',
  colour: 160,
  tooltip: 'Returns array of all active Prolog session IDs.',
  helpUrl: ''
};

/**
 * Block: prolog_destroy_session
 * Destroys a Prolog session and frees resources.
 */
export const prologDestroySessionBlock: Blockly.BlockDefinition = {
  type: 'prolog_destroy_session',
  message0: '🗑️ Destroy Prolog session %1',
  args0: [
    {
      type: 'input_value',
      name: 'SESSION_ID',
      check: 'String'
    }
  ],
  previousStatement: null,
  nextStatement: null,
  colour: 160,
  tooltip: 'Destroy a Prolog session and free its resources.',
  helpUrl: ''
};

/**
 * Block: prolog_get_session_resource
 * Gets the current session state via MCP resource.
 */
export const prologGetSessionResourceBlock: Blockly.BlockDefinition = {
  type: 'prolog_get_session_resource',
  message0: '📖 Get session state resource',
  output: 'Object',
  colour: 160,
  tooltip: 'Read prolog://sessions/current resource for session state.',
  helpUrl: ''
};

/**
 * Block: prolog_session_lifecycle
 * High-level session lifecycle management (create → use → destroy).
 */
export const prologSessionLifecycleBlock: Blockly.BlockDefinition = {
  type: 'prolog_session_lifecycle',
  message0: '🔄 Session lifecycle %1 %2 do %3 %4 then destroy',
  args0: [
    {
      type: 'field_dropdown',
      name: 'ACTION',
      options: [
        ['create', 'create'],
        ['use existing', 'use']
      ]
    },
    {
      type: 'input_value',
      name: 'SESSION_ID',
      check: 'String'
    },
    {
      type: 'input_dummy'
    },
    {
      type: 'input_statement',
      name: 'DO'
    }
  ],
  previousStatement: null,
  nextStatement: null,
  colour: 160,
  tooltip: 'Manage full session lifecycle: create, execute statements, then destroy.',
  helpUrl: ''
};

// Export all session blocks
export const sessionBlocks: Blockly.BlockDefinition[] = [
  prologCreateSessionBlock,
  prologCreateSessionSimpleBlock,
  prologListSessionsBlock,
  prologDestroySessionBlock,
  prologGetSessionResourceBlock,
  prologSessionLifecycleBlock
];

/**
 * Register all session blocks with Blockly
 */
export function registerSessionBlocks(): void {
  const BlocklyRef = (globalThis as any).Blockly;
  if (!BlocklyRef) {
    console.warn('Blockly not found in globalThis, skipping block registration');
    return;
  }
  
  sessionBlocks.forEach(block => {
    BlocklyRef.Blocks[block.type] = {
      init: function(this: Blockly.Block) {
        this.jsonInit(block);
      }
    };
  });
}
