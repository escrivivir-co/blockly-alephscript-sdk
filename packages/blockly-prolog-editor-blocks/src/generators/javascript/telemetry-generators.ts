/**
 * JavaScript Generator for Telemetry Blocks
 */

import * as Blockly from 'blockly';
import { javascriptGenerator, Order } from 'blockly/javascript';

export function registerTelemetryGenerators(): void {
  
  // prolog_get_telemetry_status
  javascriptGenerator.forBlock['prolog_get_telemetry_status'] = function(
    _block: Blockly.Block,
    _generator: typeof javascriptGenerator
  ): [string, number] {
    const code = `await mcpClient.callTool('prolog_get_telemetry_status', {})`;
    return [code, Order.AWAIT];
  };

  // prolog_get_telemetry_resource
  javascriptGenerator.forBlock['prolog_get_telemetry_resource'] = function(
    _block: Blockly.Block,
    _generator: typeof javascriptGenerator
  ): [string, number] {
    const code = `await mcpClient.readResource('prolog://telemetry/current')`;
    return [code, Order.AWAIT];
  };

  // prolog_sensor_type_dropdown
  javascriptGenerator.forBlock['prolog_sensor_type_dropdown'] = function(
    block: Blockly.Block,
    _generator: typeof javascriptGenerator
  ): [string, number] {
    const type = block.getFieldValue('TYPE');
    return [`'${type}'`, Order.ATOMIC];
  };

  // prolog_sbr_reasoning
  javascriptGenerator.forBlock['prolog_sbr_reasoning'] = function(
    block: Blockly.Block,
    generator: typeof javascriptGenerator
  ): [string, number] {
    const sensorType = generator.valueToCode(block, 'SENSOR_TYPE', Order.ATOMIC) || "'generic'";
    const sessionId = generator.valueToCode(block, 'SESSION_ID', Order.ATOMIC) || "''";
    const code = `await (async () => {
  // Get current telemetry
  const telemetry = await mcpClient.callTool('prolog_get_telemetry_status', {});
  // Assert telemetry as facts
  if (telemetry.sensors) {
    for (const sensor of telemetry.sensors) {
      await mcpClient.callTool('prolog_assert_fact', {
        fact: \`sensor_value(\${sensor.type}, \${sensor.value})\`,
        sessionId: ${sessionId}
      });
    }
  }
  // Query for reasoning
  const result = await mcpClient.callTool('prolog_query', {
    query: \`sbr_decision(${sensorType.replace(/'/g, '')}, Decision)\`,
    sessionId: ${sessionId}
  });
  return result;
})()`;
    return [code, Order.AWAIT];
  };

  // prolog_telemetry_to_facts
  javascriptGenerator.forBlock['prolog_telemetry_to_facts'] = function(
    block: Blockly.Block,
    generator: typeof javascriptGenerator
  ): string {
    const sessionId = generator.valueToCode(block, 'SESSION_ID', Order.ATOMIC) || "''";
    return `{
  const telemetry = await mcpClient.callTool('prolog_get_telemetry_status', {});
  if (telemetry.sensors) {
    for (const sensor of telemetry.sensors) {
      await mcpClient.callTool('prolog_assert_fact', {
        fact: \`sensor_value('\${sensor.type}', \${sensor.value})\`,
        sessionId: ${sessionId}
      });
    }
  }
}\n`;
  };

  // prolog_telemetry_check_prompt
  javascriptGenerator.forBlock['prolog_telemetry_check_prompt'] = function(
    block: Blockly.Block,
    generator: typeof javascriptGenerator
  ): [string, number] {
    const sessionId = generator.valueToCode(block, 'SESSION_ID', Order.ATOMIC) || "''";
    const code = `await mcpClient.getPrompt('telemetry_check', { sessionId: ${sessionId} })`;
    return [code, Order.AWAIT];
  };

  // prolog_iot_event_handler
  javascriptGenerator.forBlock['prolog_iot_event_handler'] = function(
    block: Blockly.Block,
    generator: typeof javascriptGenerator
  ): string {
    const eventType = generator.valueToCode(block, 'EVENT_TYPE', Order.ATOMIC) || "'sensor_update'";
    const handlerCode = generator.statementToCode(block, 'HANDLER');
    return `iotEventBus.on(${eventType}, async (event) => {
${generator.prefixLines(handlerCode, generator.INDENT)}});\n`;
  };

  // prolog_telemetry_threshold
  javascriptGenerator.forBlock['prolog_telemetry_threshold'] = function(
    block: Blockly.Block,
    generator: typeof javascriptGenerator
  ): [string, number] {
    const sensor = generator.valueToCode(block, 'SENSOR', Order.ATOMIC) || "''";
    const op = block.getFieldValue('OP');
    const threshold = generator.valueToCode(block, 'THRESHOLD', Order.ATOMIC) || '0';
    
    const opMap: Record<string, string> = {
      'gt': '>',
      'gte': '>=',
      'lt': '<',
      'lte': '<=',
      'eq': '==='
    };
    
    const code = `(await mcpClient.callTool('prolog_get_telemetry_status', {})).sensors?.find(s => s.type === ${sensor})?.value ${opMap[op]} ${threshold}`;
    return [code, Order.RELATIONAL];
  };
}
