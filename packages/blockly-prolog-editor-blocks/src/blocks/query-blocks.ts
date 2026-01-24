/**
 * Query and Assertion Blocks for MCPPrologServer
 * 
 * Blocks for executing Prolog queries with backtracking support
 * and asserting dynamic facts into sessions.
 */

import * as Blockly from 'blockly';

/**
 * Block: prolog_query
 * Execute a Prolog query with full backtracking support.
 */
export const prologQueryBlock: Blockly.BlockDefinition = {
  type: 'prolog_query',
  message0: '🔍 Query %1 in session %2',
  args0: [
    {
      type: 'input_value',
      name: 'QUERY',
      check: 'String'
    },
    {
      type: 'input_value',
      name: 'SESSION_ID',
      check: 'String'
    }
  ],
  output: 'PrologResult',
  colour: 230,
  tooltip: 'Execute a Prolog query with backtracking. Returns bindings array.',
  helpUrl: ''
};

/**
 * Block: prolog_query_with_limit
 * Execute a Prolog query with result limit.
 */
export const prologQueryWithLimitBlock: Blockly.BlockDefinition = {
  type: 'prolog_query_with_limit',
  message0: '🔍 Query %1 in session %2 limit %3 results',
  args0: [
    {
      type: 'input_value',
      name: 'QUERY',
      check: 'String'
    },
    {
      type: 'input_value',
      name: 'SESSION_ID',
      check: 'String'
    },
    {
      type: 'field_number',
      name: 'LIMIT',
      value: 10,
      min: 1,
      max: 1000
    }
  ],
  output: 'PrologResult',
  colour: 230,
  tooltip: 'Execute a Prolog query with limited results.',
  helpUrl: ''
};

/**
 * Block: prolog_assert_fact
 * Add a dynamic fact to a Prolog session.
 */
export const prologAssertFactBlock: Blockly.BlockDefinition = {
  type: 'prolog_assert_fact',
  message0: '➕ Assert fact %1 in session %2',
  args0: [
    {
      type: 'input_value',
      name: 'FACT',
      check: 'String'
    },
    {
      type: 'input_value',
      name: 'SESSION_ID',
      check: 'String'
    }
  ],
  previousStatement: null,
  nextStatement: null,
  colour: 230,
  tooltip: 'Add a dynamic fact to the Prolog session. Example: parent(tom, mary)',
  helpUrl: ''
};

/**
 * Block: prolog_retract_fact
 * Remove a dynamic fact from a Prolog session.
 */
export const prologRetractFactBlock: Blockly.BlockDefinition = {
  type: 'prolog_retract_fact',
  message0: '➖ Retract fact %1 from session %2',
  args0: [
    {
      type: 'input_value',
      name: 'FACT',
      check: 'String'
    },
    {
      type: 'input_value',
      name: 'SESSION_ID',
      check: 'String'
    }
  ],
  previousStatement: null,
  nextStatement: null,
  colour: 230,
  tooltip: 'Remove a dynamic fact from the Prolog session.',
  helpUrl: ''
};

/**
 * Block: prolog_query_all
 * Execute query and collect all solutions.
 */
export const prologQueryAllBlock: Blockly.BlockDefinition = {
  type: 'prolog_query_all',
  message0: '🔍 Find all solutions for %1 in session %2',
  args0: [
    {
      type: 'input_value',
      name: 'QUERY',
      check: 'String'
    },
    {
      type: 'input_value',
      name: 'SESSION_ID',
      check: 'String'
    }
  ],
  output: 'Array',
  colour: 230,
  tooltip: 'Execute query and return all solutions as array.',
  helpUrl: ''
};

/**
 * Block: prolog_query_once
 * Execute query and return only first solution.
 */
export const prologQueryOnceBlock: Blockly.BlockDefinition = {
  type: 'prolog_query_once',
  message0: '🔍 Find first solution for %1 in session %2',
  args0: [
    {
      type: 'input_value',
      name: 'QUERY',
      check: 'String'
    },
    {
      type: 'input_value',
      name: 'SESSION_ID',
      check: 'String'
    }
  ],
  output: 'Object',
  colour: 230,
  tooltip: 'Execute query and return only the first solution.',
  helpUrl: ''
};

/**
 * Block: prolog_decidir_accion
 * Teatro-specific: Execute decidir_accion/2 for character reasoning.
 */
export const prologDecidirAccionBlock: Blockly.BlockDefinition = {
  type: 'prolog_decidir_accion',
  message0: '🎭 Character %1 decide action in context %2 session %3',
  args0: [
    {
      type: 'input_value',
      name: 'CHARACTER',
      check: 'String'
    },
    {
      type: 'input_value',
      name: 'CONTEXT',
      check: 'String'
    },
    {
      type: 'input_value',
      name: 'SESSION_ID',
      check: 'String'
    }
  ],
  output: 'String',
  colour: 300,
  tooltip: 'Execute decidir_accion(Character, Action) for Teatro reasoning.',
  helpUrl: ''
};

/**
 * Block: prolog_bindings_extractor
 * Extract a specific binding from query result.
 */
export const prologBindingsExtractorBlock: Blockly.BlockDefinition = {
  type: 'prolog_bindings_extractor',
  message0: '📤 Get binding %1 from result %2',
  args0: [
    {
      type: 'input_value',
      name: 'VAR_NAME',
      check: 'String'
    },
    {
      type: 'input_value',
      name: 'RESULT',
      check: 'PrologResult'
    }
  ],
  output: null,
  colour: 230,
  tooltip: 'Extract a variable binding from a Prolog query result.',
  helpUrl: ''
};

// Export all query blocks
export const queryBlocks: Blockly.BlockDefinition[] = [
  prologQueryBlock,
  prologQueryWithLimitBlock,
  prologAssertFactBlock,
  prologRetractFactBlock,
  prologQueryAllBlock,
  prologQueryOnceBlock,
  prologDecidirAccionBlock,
  prologBindingsExtractorBlock
];

/**
 * Register all query blocks with Blockly
 */
export function registerQueryBlocks(): void {
  const BlocklyRef = (globalThis as any).Blockly;
  if (!BlocklyRef) {
    console.warn('Blockly not found in globalThis, skipping block registration');
    return;
  }
  
  queryBlocks.forEach(block => {
    BlocklyRef.Blocks[block.type] = {
      init: function(this: Blockly.Block) {
        this.jsonInit(block);
      }
    };
  });
}
