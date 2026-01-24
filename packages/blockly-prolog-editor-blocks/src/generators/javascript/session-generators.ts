/**
 * JavaScript Generator for Session Blocks
 */

import * as Blockly from 'blockly';
import { javascriptGenerator, Order } from 'blockly/javascript';

export function registerSessionGenerators(): void {
  
  // prolog_create_session
  javascriptGenerator.forBlock['prolog_create_session'] = function(
    block: Blockly.Block,
    generator: typeof javascriptGenerator
  ): [string, number] {
    const sessionId = generator.valueToCode(block, 'SESSION_ID', Order.ATOMIC) || "''";
    const template = generator.valueToCode(block, 'TEMPLATE', Order.ATOMIC) || "''";
    const code = `await mcpClient.callTool('prolog_create_session', { sessionId: ${sessionId}, template: ${template} })`;
    return [code, Order.AWAIT];
  };

  // prolog_create_session_simple
  javascriptGenerator.forBlock['prolog_create_session_simple'] = function(
    block: Blockly.Block,
    generator: typeof javascriptGenerator
  ): [string, number] {
    const sessionId = generator.valueToCode(block, 'SESSION_ID', Order.ATOMIC) || "''";
    const code = `await mcpClient.callTool('prolog_create_session', { sessionId: ${sessionId} })`;
    return [code, Order.AWAIT];
  };

  // prolog_list_sessions
  javascriptGenerator.forBlock['prolog_list_sessions'] = function(
    _block: Blockly.Block,
    _generator: typeof javascriptGenerator
  ): [string, number] {
    const code = `await mcpClient.callTool('prolog_list_sessions', {})`;
    return [code, Order.AWAIT];
  };

  // prolog_destroy_session
  javascriptGenerator.forBlock['prolog_destroy_session'] = function(
    block: Blockly.Block,
    generator: typeof javascriptGenerator
  ): string {
    const sessionId = generator.valueToCode(block, 'SESSION_ID', Order.ATOMIC) || "''";
    return `await mcpClient.callTool('prolog_destroy_session', { sessionId: ${sessionId} });\n`;
  };

  // prolog_get_session_resource
  javascriptGenerator.forBlock['prolog_get_session_resource'] = function(
    _block: Blockly.Block,
    _generator: typeof javascriptGenerator
  ): [string, number] {
    const code = `await mcpClient.readResource('prolog://sessions/current')`;
    return [code, Order.AWAIT];
  };

  // prolog_session_lifecycle
  javascriptGenerator.forBlock['prolog_session_lifecycle'] = function(
    block: Blockly.Block,
    generator: typeof javascriptGenerator
  ): string {
    const action = block.getFieldValue('ACTION');
    const sessionId = generator.valueToCode(block, 'SESSION_ID', Order.ATOMIC) || "'default'";
    const doCode = generator.statementToCode(block, 'DO');
    
    let code = '';
    if (action === 'create') {
      code += `await mcpClient.callTool('prolog_create_session', { sessionId: ${sessionId} });\n`;
    }
    code += `try {\n`;
    code += generator.prefixLines(doCode, generator.INDENT);
    code += `} finally {\n`;
    code += generator.prefixLines(
      `await mcpClient.callTool('prolog_destroy_session', { sessionId: ${sessionId} });\n`,
      generator.INDENT
    );
    code += `}\n`;
    return code;
  };
}
