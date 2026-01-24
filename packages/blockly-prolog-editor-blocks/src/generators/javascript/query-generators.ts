/**
 * JavaScript Generator for Query Blocks
 */

import * as Blockly from 'blockly';
import { javascriptGenerator, Order } from 'blockly/javascript';

export function registerQueryGenerators(): void {
  
  // prolog_query
  javascriptGenerator.forBlock['prolog_query'] = function(
    block: Blockly.Block,
    generator: typeof javascriptGenerator
  ): [string, number] {
    const query = generator.valueToCode(block, 'QUERY', Order.ATOMIC) || "''";
    const sessionId = generator.valueToCode(block, 'SESSION_ID', Order.ATOMIC) || "''";
    const code = `await mcpClient.callTool('prolog_query', { query: ${query}, sessionId: ${sessionId} })`;
    return [code, Order.AWAIT];
  };

  // prolog_query_with_limit
  javascriptGenerator.forBlock['prolog_query_with_limit'] = function(
    block: Blockly.Block,
    generator: typeof javascriptGenerator
  ): [string, number] {
    const query = generator.valueToCode(block, 'QUERY', Order.ATOMIC) || "''";
    const sessionId = generator.valueToCode(block, 'SESSION_ID', Order.ATOMIC) || "''";
    const limit = block.getFieldValue('LIMIT') || 10;
    const code = `await mcpClient.callTool('prolog_query', { query: ${query}, sessionId: ${sessionId}, limit: ${limit} })`;
    return [code, Order.AWAIT];
  };

  // prolog_assert_fact
  javascriptGenerator.forBlock['prolog_assert_fact'] = function(
    block: Blockly.Block,
    generator: typeof javascriptGenerator
  ): string {
    const fact = generator.valueToCode(block, 'FACT', Order.ATOMIC) || "''";
    const sessionId = generator.valueToCode(block, 'SESSION_ID', Order.ATOMIC) || "''";
    return `await mcpClient.callTool('prolog_assert_fact', { fact: ${fact}, sessionId: ${sessionId} });\n`;
  };

  // prolog_retract_fact
  javascriptGenerator.forBlock['prolog_retract_fact'] = function(
    block: Blockly.Block,
    generator: typeof javascriptGenerator
  ): string {
    const fact = generator.valueToCode(block, 'FACT', Order.ATOMIC) || "''";
    const sessionId = generator.valueToCode(block, 'SESSION_ID', Order.ATOMIC) || "''";
    return `await mcpClient.callTool('prolog_query', { query: \`retract(\${${fact}})\`, sessionId: ${sessionId} });\n`;
  };

  // prolog_query_all
  javascriptGenerator.forBlock['prolog_query_all'] = function(
    block: Blockly.Block,
    generator: typeof javascriptGenerator
  ): [string, number] {
    const query = generator.valueToCode(block, 'QUERY', Order.ATOMIC) || "''";
    const sessionId = generator.valueToCode(block, 'SESSION_ID', Order.ATOMIC) || "''";
    const code = `(await mcpClient.callTool('prolog_query', { query: ${query}, sessionId: ${sessionId} })).bindings`;
    return [code, Order.AWAIT];
  };

  // prolog_query_once
  javascriptGenerator.forBlock['prolog_query_once'] = function(
    block: Blockly.Block,
    generator: typeof javascriptGenerator
  ): [string, number] {
    const query = generator.valueToCode(block, 'QUERY', Order.ATOMIC) || "''";
    const sessionId = generator.valueToCode(block, 'SESSION_ID', Order.ATOMIC) || "''";
    const code = `(await mcpClient.callTool('prolog_query', { query: ${query}, sessionId: ${sessionId}, limit: 1 })).bindings[0]`;
    return [code, Order.AWAIT];
  };

  // prolog_decidir_accion
  javascriptGenerator.forBlock['prolog_decidir_accion'] = function(
    block: Blockly.Block,
    generator: typeof javascriptGenerator
  ): [string, number] {
    const character = generator.valueToCode(block, 'CHARACTER', Order.ATOMIC) || "''";
    const context = generator.valueToCode(block, 'CONTEXT', Order.ATOMIC) || "''";
    const sessionId = generator.valueToCode(block, 'SESSION_ID', Order.ATOMIC) || "''";
    const code = `(await mcpClient.callTool('prolog_query', { query: \`decidir_accion(\${${character}}, Accion)\`, sessionId: ${sessionId} })).bindings[0]?.Accion`;
    return [code, Order.AWAIT];
  };

  // prolog_bindings_extractor
  javascriptGenerator.forBlock['prolog_bindings_extractor'] = function(
    block: Blockly.Block,
    generator: typeof javascriptGenerator
  ): [string, number] {
    const varName = generator.valueToCode(block, 'VAR_NAME', Order.ATOMIC) || "''";
    const result = generator.valueToCode(block, 'RESULT', Order.ATOMIC) || '{}';
    const code = `${result}.bindings?.map(b => b[${varName}])`;
    return [code, Order.MEMBER];
  };
}
