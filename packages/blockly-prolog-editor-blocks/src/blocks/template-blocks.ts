/**
 * Template Blocks for MCPPrologServer
 * 
 * Blocks for accessing local and SDK templates for rapid prototyping.
 */

import * as Blockly from 'blockly';

/**
 * Block: prolog_get_templates
 * Get the local template catalog.
 */
export const prologGetTemplatesBlock: Blockly.BlockDefinition = {
  type: 'prolog_get_templates',
  message0: '📋 Get local templates catalog',
  output: 'Array',
  colour: 45,
  tooltip: 'Get catalog of available local Prolog templates.',
  helpUrl: ''
};

/**
 * Block: prolog_get_template_content
 * Get content of a specific local template.
 */
export const prologGetTemplateContentBlock: Blockly.BlockDefinition = {
  type: 'prolog_get_template_content',
  message0: '📄 Get template content %1',
  args0: [
    {
      type: 'input_value',
      name: 'TEMPLATE_ID',
      check: 'String'
    }
  ],
  output: 'String',
  colour: 45,
  tooltip: 'Get the Prolog content of a specific template.',
  helpUrl: ''
};

/**
 * Block: prolog_list_sdk_templates
 * List available SDK templates.
 */
export const prologListSdkTemplatesBlock: Blockly.BlockDefinition = {
  type: 'prolog_list_sdk_templates',
  message0: '📋 List SDK templates',
  output: 'Array',
  colour: 45,
  tooltip: 'List templates available in mcp-core-sdk.',
  helpUrl: ''
};

/**
 * Block: prolog_get_sdk_template_content
 * Get content of a specific SDK template.
 */
export const prologGetSdkTemplateContentBlock: Blockly.BlockDefinition = {
  type: 'prolog_get_sdk_template_content',
  message0: '📄 Get SDK template %1 content',
  args0: [
    {
      type: 'input_value',
      name: 'TEMPLATE_ID',
      check: 'String'
    }
  ],
  output: 'String',
  colour: 45,
  tooltip: 'Get the content of a specific SDK template.',
  helpUrl: ''
};

/**
 * Block: prolog_get_templates_resource
 * Get templates via MCP resource.
 */
export const prologGetTemplatesResourceBlock: Blockly.BlockDefinition = {
  type: 'prolog_get_templates_resource',
  message0: '📖 Get templates resource',
  output: 'Object',
  colour: 45,
  tooltip: 'Read prolog://templates/catalog resource.',
  helpUrl: ''
};

/**
 * Block: prolog_get_sdk_resource
 * Get SDK templates via MCP resource.
 */
export const prologGetSdkResourceBlock: Blockly.BlockDefinition = {
  type: 'prolog_get_sdk_resource',
  message0: '📖 Get SDK templates resource',
  output: 'Object',
  colour: 45,
  tooltip: 'Read prolog://sdk/templates resource.',
  helpUrl: ''
};

/**
 * Block: prolog_template_dropdown
 * Dropdown with common template types.
 */
export const prologTemplateDropdownBlock: Blockly.BlockDefinition = {
  type: 'prolog_template_dropdown',
  message0: 'Template type %1',
  args0: [
    {
      type: 'field_dropdown',
      name: 'TYPE',
      options: [
        ['brain (character)', 'brain'],
        ['iot (sensors)', 'iot'],
        ['generic', 'generic'],
        ['state-machine', 'state-machine'],
        ['simu (simulation)', 'simu']
      ]
    }
  ],
  output: 'String',
  colour: 45,
  tooltip: 'Select a template type for SDK templates.',
  helpUrl: ''
};

/**
 * Block: prolog_use_template
 * Load a template into a session.
 */
export const prologUseTemplateBlock: Blockly.BlockDefinition = {
  type: 'prolog_use_template',
  message0: '📋 Use template %1 %2 in session %3',
  args0: [
    {
      type: 'field_dropdown',
      name: 'SOURCE',
      options: [
        ['local', 'local'],
        ['SDK', 'sdk']
      ]
    },
    {
      type: 'input_value',
      name: 'TEMPLATE_ID',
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
  colour: 45,
  tooltip: 'Load a template (local or SDK) into a Prolog session.',
  helpUrl: ''
};

// Export all template blocks
export const templateBlocks: Blockly.BlockDefinition[] = [
  prologGetTemplatesBlock,
  prologGetTemplateContentBlock,
  prologListSdkTemplatesBlock,
  prologGetSdkTemplateContentBlock,
  prologGetTemplatesResourceBlock,
  prologGetSdkResourceBlock,
  prologTemplateDropdownBlock,
  prologUseTemplateBlock
];

/**
 * Register all template blocks with Blockly
 */
export function registerTemplateBlocks(): void {
  const BlocklyRef = (globalThis as any).Blockly;
  if (!BlocklyRef) {
    console.warn('Blockly not found in globalThis, skipping block registration');
    return;
  }
  
  templateBlocks.forEach(block => {
    BlocklyRef.Blocks[block.type] = {
      init: function(this: Blockly.Block) {
        this.jsonInit(block);
      }
    };
  });
}
