/**
 * Knowledge Base Blocks for MCPPrologServer
 * 
 * Blocks for loading, consulting, and persisting Prolog rules
 * via files and SQLite database.
 */

import * as Blockly from 'blockly';

/**
 * Block: prolog_consult_file
 * Load a .pl or .brain.pl file into a session.
 */
export const prologConsultFileBlock: Blockly.BlockDefinition = {
  type: 'prolog_consult_file',
  message0: '📂 Consult file %1 in session %2',
  args0: [
    {
      type: 'input_value',
      name: 'FILE_PATH',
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
  colour: 65,
  tooltip: 'Load a .pl or .brain.pl file into the Prolog session.',
  helpUrl: ''
};

/**
 * Block: prolog_consult_brain
 * Load a character brain file (Teatro integration).
 */
export const prologConsultBrainBlock: Blockly.BlockDefinition = {
  type: 'prolog_consult_brain',
  message0: '🧠 Load brain %1 for character %2 in session %3',
  args0: [
    {
      type: 'input_value',
      name: 'CHARACTER',
      check: 'String'
    },
    {
      type: 'input_value',
      name: 'OBRA_ID',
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
  colour: 300,
  tooltip: 'Load a character brain file (.brain.pl) from Teatro ELENCO.',
  helpUrl: ''
};

/**
 * Block: prolog_load_rules_from_db
 * Load rules from SQLite database.
 */
export const prologLoadRulesFromDbBlock: Blockly.BlockDefinition = {
  type: 'prolog_load_rules_from_db',
  message0: '💾 Load rules from DB for app %1 in session %2',
  args0: [
    {
      type: 'input_value',
      name: 'APP',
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
  colour: 65,
  tooltip: 'Load persisted rules from SQLite database into session.',
  helpUrl: ''
};

/**
 * Block: prolog_save_rule_to_db
 * Save a rule to SQLite database.
 */
export const prologSaveRuleToDbBlock: Blockly.BlockDefinition = {
  type: 'prolog_save_rule_to_db',
  message0: '💾 Save rule %1 named %2 for app %3',
  args0: [
    {
      type: 'input_value',
      name: 'CONTENT',
      check: 'String'
    },
    {
      type: 'input_value',
      name: 'NAME',
      check: 'String'
    },
    {
      type: 'input_value',
      name: 'APP',
      check: 'String'
    }
  ],
  previousStatement: null,
  nextStatement: null,
  colour: 65,
  tooltip: 'Persist a Prolog rule to SQLite database.',
  helpUrl: ''
};

/**
 * Block: prolog_get_rules_resource
 * Get the rules catalog via MCP resource.
 */
export const prologGetRulesResourceBlock: Blockly.BlockDefinition = {
  type: 'prolog_get_rules_resource',
  message0: '📖 Get rules catalog resource',
  output: 'Array',
  colour: 65,
  tooltip: 'Read prolog://rules/catalog resource for persisted rules.',
  helpUrl: ''
};

/**
 * Block: prolog_load_knowledge_base
 * High-level: Load knowledge from file AND/OR database.
 */
export const prologLoadKnowledgeBaseBlock: Blockly.BlockDefinition = {
  type: 'prolog_load_knowledge_base',
  message0: '📚 Load knowledge base %1 from %2 in session %3',
  args0: [
    {
      type: 'input_value',
      name: 'APP',
      check: 'String'
    },
    {
      type: 'field_dropdown',
      name: 'SOURCE',
      options: [
        ['file', 'file'],
        ['database', 'database'],
        ['both', 'both']
      ]
    },
    {
      type: 'input_value',
      name: 'SESSION_ID',
      check: 'String'
    }
  ],
  previousStatement: null,
  nextStatement: null,
  colour: 65,
  tooltip: 'Load knowledge base from file, database, or both.',
  helpUrl: ''
};

/**
 * Block: prolog_export_rules
 * Export session rules to file.
 */
export const prologExportRulesBlock: Blockly.BlockDefinition = {
  type: 'prolog_export_rules',
  message0: '📤 Export rules from session %1 to file %2',
  args0: [
    {
      type: 'input_value',
      name: 'SESSION_ID',
      check: 'String'
    },
    {
      type: 'input_value',
      name: 'FILE_PATH',
      check: 'String'
    }
  ],
  previousStatement: null,
  nextStatement: null,
  colour: 65,
  tooltip: 'Export all rules from a session to a .pl file.',
  helpUrl: ''
};

/**
 * Block: prolog_clear_knowledge_base
 * Clear all facts and rules from a session.
 */
export const prologClearKnowledgeBaseBlock: Blockly.BlockDefinition = {
  type: 'prolog_clear_knowledge_base',
  message0: '🗑️ Clear knowledge base in session %1',
  args0: [
    {
      type: 'input_value',
      name: 'SESSION_ID',
      check: 'String'
    }
  ],
  previousStatement: null,
  nextStatement: null,
  colour: 65,
  tooltip: 'Clear all dynamic facts and consulted rules from session.',
  helpUrl: ''
};

// Export all knowledge base blocks
export const knowledgeBaseBlocks: Blockly.BlockDefinition[] = [
  prologConsultFileBlock,
  prologConsultBrainBlock,
  prologLoadRulesFromDbBlock,
  prologSaveRuleToDbBlock,
  prologGetRulesResourceBlock,
  prologLoadKnowledgeBaseBlock,
  prologExportRulesBlock,
  prologClearKnowledgeBaseBlock
];

/**
 * Register all knowledge base blocks with Blockly
 */
export function registerKnowledgeBaseBlocks(): void {
  const BlocklyRef = (globalThis as any).Blockly;
  if (!BlocklyRef) {
    console.warn('Blockly not found in globalThis, skipping block registration');
    return;
  }
  
  knowledgeBaseBlocks.forEach(block => {
    BlocklyRef.Blocks[block.type] = {
      init: function(this: Blockly.Block) {
        this.jsonInit(block);
      }
    };
  });
}
