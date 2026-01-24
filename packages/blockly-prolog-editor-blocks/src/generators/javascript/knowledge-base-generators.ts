/**
 * JavaScript Generator for Knowledge Base Blocks
 */

import * as Blockly from 'blockly';
import { javascriptGenerator, Order } from 'blockly/javascript';

export function registerKnowledgeBaseGenerators(): void {
  
  // prolog_consult_file
  javascriptGenerator.forBlock['prolog_consult_file'] = function(
    block: Blockly.Block,
    generator: typeof javascriptGenerator
  ): string {
    const filePath = generator.valueToCode(block, 'FILE_PATH', Order.ATOMIC) || "''";
    const sessionId = generator.valueToCode(block, 'SESSION_ID', Order.ATOMIC) || "''";
    return `await mcpClient.callTool('prolog_consult_file', { filePath: ${filePath}, sessionId: ${sessionId} });\n`;
  };

  // prolog_consult_brain
  javascriptGenerator.forBlock['prolog_consult_brain'] = function(
    block: Blockly.Block,
    generator: typeof javascriptGenerator
  ): string {
    const character = generator.valueToCode(block, 'CHARACTER', Order.ATOMIC) || "''";
    const obraId = generator.valueToCode(block, 'OBRA_ID', Order.ATOMIC) || "''";
    const sessionId = generator.valueToCode(block, 'SESSION_ID', Order.ATOMIC) || "''";
    // Construir path: ARCHIVO/DISCO/TALLER/ELENCO/{character}/{character}-prolog.brain.pl
    const code = `await mcpClient.callTool('prolog_consult_file', { 
  filePath: \`ARCHIVO/DISCO/TALLER/ELENCO/\${${character}}/\${${character}}-prolog.brain.pl\`,
  sessionId: ${sessionId}
});\n`;
    return code;
  };

  // prolog_load_rules_from_db
  javascriptGenerator.forBlock['prolog_load_rules_from_db'] = function(
    block: Blockly.Block,
    generator: typeof javascriptGenerator
  ): string {
    const app = generator.valueToCode(block, 'APP', Order.ATOMIC) || "''";
    const sessionId = generator.valueToCode(block, 'SESSION_ID', Order.ATOMIC) || "''";
    return `await mcpClient.callTool('prolog_load_rules_from_db', { app: ${app}, sessionId: ${sessionId} });\n`;
  };

  // prolog_save_rule_to_db
  javascriptGenerator.forBlock['prolog_save_rule_to_db'] = function(
    block: Blockly.Block,
    generator: typeof javascriptGenerator
  ): string {
    const content = generator.valueToCode(block, 'CONTENT', Order.ATOMIC) || "''";
    const name = generator.valueToCode(block, 'NAME', Order.ATOMIC) || "''";
    const app = generator.valueToCode(block, 'APP', Order.ATOMIC) || "''";
    return `await mcpClient.callTool('prolog_save_rule_to_db', { content: ${content}, name: ${name}, app: ${app} });\n`;
  };

  // prolog_get_rules_resource
  javascriptGenerator.forBlock['prolog_get_rules_resource'] = function(
    _block: Blockly.Block,
    _generator: typeof javascriptGenerator
  ): [string, number] {
    const code = `await mcpClient.readResource('prolog://rules/catalog')`;
    return [code, Order.AWAIT];
  };

  // prolog_load_knowledge_base
  javascriptGenerator.forBlock['prolog_load_knowledge_base'] = function(
    block: Blockly.Block,
    generator: typeof javascriptGenerator
  ): string {
    const app = generator.valueToCode(block, 'APP', Order.ATOMIC) || "''";
    const source = block.getFieldValue('SOURCE');
    const sessionId = generator.valueToCode(block, 'SESSION_ID', Order.ATOMIC) || "''";
    
    let code = '';
    if (source === 'file' || source === 'both') {
      code += `await mcpClient.callTool('prolog_consult_file', { filePath: \`\${${app}}.pl\`, sessionId: ${sessionId} });\n`;
    }
    if (source === 'database' || source === 'both') {
      code += `await mcpClient.callTool('prolog_load_rules_from_db', { app: ${app}, sessionId: ${sessionId} });\n`;
    }
    return code;
  };

  // prolog_export_rules
  javascriptGenerator.forBlock['prolog_export_rules'] = function(
    block: Blockly.Block,
    generator: typeof javascriptGenerator
  ): string {
    const sessionId = generator.valueToCode(block, 'SESSION_ID', Order.ATOMIC) || "''";
    const filePath = generator.valueToCode(block, 'FILE_PATH', Order.ATOMIC) || "''";
    return `// Export rules from session ${sessionId} to ${filePath}\nconsole.log('Export not yet implemented');\n`;
  };

  // prolog_clear_knowledge_base
  javascriptGenerator.forBlock['prolog_clear_knowledge_base'] = function(
    block: Blockly.Block,
    generator: typeof javascriptGenerator
  ): string {
    const sessionId = generator.valueToCode(block, 'SESSION_ID', Order.ATOMIC) || "''";
    return `await mcpClient.callTool('prolog_query', { query: 'retractall(_)', sessionId: ${sessionId} });\n`;
  };
}
