/**
 * Telemetry Blocks for MCPPrologServer
 * 
 * Blocks for IoT integration and sensor-based reasoning (SBR).
 */

import * as Blockly from 'blockly';

/**
 * Block: prolog_get_telemetry_status
 * Get current IoT telemetry status.
 */
export const prologGetTelemetryStatusBlock: Blockly.BlockDefinition = {
  type: 'prolog_get_telemetry_status',
  message0: '📡 Get telemetry status',
  output: 'Object',
  colour: 330,
  tooltip: 'Get current IoT telemetry status for sensor-based reasoning.',
  helpUrl: ''
};

/**
 * Block: prolog_get_telemetry_resource
 * Get telemetry data via MCP resource.
 */
export const prologGetTelemetryResourceBlock: Blockly.BlockDefinition = {
  type: 'prolog_get_telemetry_resource',
  message0: '📖 Get telemetry resource',
  output: 'Object',
  colour: 330,
  tooltip: 'Read prolog://telemetry/current resource.',
  helpUrl: ''
};

/**
 * Block: prolog_sensor_type_dropdown
 * Dropdown for common sensor types.
 */
export const prologSensorTypeDropdownBlock: Blockly.BlockDefinition = {
  type: 'prolog_sensor_type_dropdown',
  message0: 'Sensor type %1',
  args0: [
    {
      type: 'field_dropdown',
      name: 'TYPE',
      options: [
        ['temperature', 'temperature'],
        ['humidity', 'humidity'],
        ['presence', 'presence'],
        ['light', 'light'],
        ['motion', 'motion'],
        ['generic', 'generic']
      ]
    }
  ],
  output: 'String',
  colour: 330,
  tooltip: 'Select a sensor type for telemetry operations.',
  helpUrl: ''
};

/**
 * Block: prolog_sbr_reasoning
 * Sensor-Based Reasoning: combine telemetry with Prolog rules.
 */
export const prologSbrReasoningBlock: Blockly.BlockDefinition = {
  type: 'prolog_sbr_reasoning',
  message0: '🧠📡 SBR reasoning for %1 sensor in session %2',
  args0: [
    {
      type: 'input_value',
      name: 'SENSOR_TYPE',
      check: 'String'
    },
    {
      type: 'input_value',
      name: 'SESSION_ID',
      check: 'String'
    }
  ],
  output: 'Object',
  colour: 330,
  tooltip: 'Execute Sensor-Based Reasoning combining telemetry data with Prolog rules.',
  helpUrl: ''
};

/**
 * Block: prolog_telemetry_to_facts
 * Convert telemetry data to Prolog facts.
 */
export const prologTelemetryToFactsBlock: Blockly.BlockDefinition = {
  type: 'prolog_telemetry_to_facts',
  message0: '📡➡️ Convert telemetry to facts in session %1',
  args0: [
    {
      type: 'input_value',
      name: 'SESSION_ID',
      check: 'String'
    }
  ],
  previousStatement: null,
  nextStatement: null,
  colour: 330,
  tooltip: 'Assert current telemetry data as Prolog facts in session.',
  helpUrl: ''
};

/**
 * Block: prolog_telemetry_check_prompt
 * Use telemetry_check prompt for guided integration.
 */
export const prologTelemetryCheckPromptBlock: Blockly.BlockDefinition = {
  type: 'prolog_telemetry_check_prompt',
  message0: '📋 Telemetry check workflow for session %1',
  args0: [
    {
      type: 'input_value',
      name: 'SESSION_ID',
      check: 'String'
    }
  ],
  output: 'Object',
  colour: 330,
  tooltip: 'Execute telemetry_check prompt for guided IoT integration.',
  helpUrl: ''
};

/**
 * Block: prolog_iot_event_handler
 * Handle IoT events with Prolog reasoning.
 */
export const prologIotEventHandlerBlock: Blockly.BlockDefinition = {
  type: 'prolog_iot_event_handler',
  message0: '📡 When %1 event then %2',
  args0: [
    {
      type: 'input_value',
      name: 'EVENT_TYPE',
      check: 'String'
    },
    {
      type: 'input_statement',
      name: 'HANDLER'
    }
  ],
  previousStatement: null,
  nextStatement: null,
  colour: 330,
  tooltip: 'Handle IoT events and trigger Prolog reasoning.',
  helpUrl: ''
};

/**
 * Block: prolog_telemetry_threshold
 * Check telemetry value against threshold.
 */
export const prologTelemetryThresholdBlock: Blockly.BlockDefinition = {
  type: 'prolog_telemetry_threshold',
  message0: 'Telemetry %1 %2 %3',
  args0: [
    {
      type: 'input_value',
      name: 'SENSOR',
      check: 'String'
    },
    {
      type: 'field_dropdown',
      name: 'OP',
      options: [
        ['>', 'gt'],
        ['>=', 'gte'],
        ['<', 'lt'],
        ['<=', 'lte'],
        ['==', 'eq']
      ]
    },
    {
      type: 'input_value',
      name: 'THRESHOLD',
      check: 'Number'
    }
  ],
  output: 'Boolean',
  colour: 330,
  tooltip: 'Check if telemetry value meets threshold condition.',
  helpUrl: ''
};

// Export all telemetry blocks
export const telemetryBlocks: Blockly.BlockDefinition[] = [
  prologGetTelemetryStatusBlock,
  prologGetTelemetryResourceBlock,
  prologSensorTypeDropdownBlock,
  prologSbrReasoningBlock,
  prologTelemetryToFactsBlock,
  prologTelemetryCheckPromptBlock,
  prologIotEventHandlerBlock,
  prologTelemetryThresholdBlock
];

/**
 * Register all telemetry blocks with Blockly
 */
export function registerTelemetryBlocks(): void {
  const BlocklyRef = (globalThis as any).Blockly;
  if (!BlocklyRef) {
    console.warn('Blockly not found in globalThis, skipping block registration');
    return;
  }
  
  telemetryBlocks.forEach(block => {
    BlocklyRef.Blocks[block.type] = {
      init: function(this: Blockly.Block) {
        this.jsonInit(block);
      }
    };
  });
}
