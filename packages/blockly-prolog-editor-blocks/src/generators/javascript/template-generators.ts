/**
 * JavaScript Generator for Template Blocks
 */

import * as Blockly from 'blockly';
import { javascriptGenerator, Order } from 'blockly/javascript';

export function registerTemplateGenerators(): void {
  
  // prolog_get_templates
  javascriptGenerator.forBlock['prolog_get_templates'] = function(
    _block: Blockly.Block,
    _generator: typeof javascriptGenerator
  ): [string, number] {
    const code = `await mcpClient.callTool('prolog_get_templates', {})`;
    return [code, Order.AWAIT];
  };

  // prolog_get_template_content
  javascriptGenerator.forBlock['prolog_get_template_content'] = function(
    block: Blockly.Block,
    generator: typeof javascriptGenerator
  ): [string, number] {
    const templateId = generator.valueToCode(block, 'TEMPLATE_ID', Order.ATOMIC) || "''";
    const code = `(await mcpClient.callTool('prolog_get_templates', {})).templates?.find(t => t.id === ${templateId})?.content`;
    return [code, Order.AWAIT];
  };

  // prolog_list_sdk_templates
  javascriptGenerator.forBlock['prolog_list_sdk_templates'] = function(
    _block: Blockly.Block,
    _generator: typeof javascriptGenerator
  ): [string, number] {
    const code = `await mcpClient.callTool('prolog_list_sdk_templates', {})`;
    return [code, Order.AWAIT];
  };

  // prolog_get_sdk_template_content
  javascriptGenerator.forBlock['prolog_get_sdk_template_content'] = function(
    block: Blockly.Block,
    generator: typeof javascriptGenerator
  ): [string, number] {
    const templateId = generator.valueToCode(block, 'TEMPLATE_ID', Order.ATOMIC) || "''";
    const code = `await mcpClient.callTool('prolog_get_sdk_template_content', { templateId: ${templateId} })`;
    return [code, Order.AWAIT];
  };

  // prolog_get_templates_resource
  javascriptGenerator.forBlock['prolog_get_templates_resource'] = function(
    _block: Blockly.Block,
    _generator: typeof javascriptGenerator
  ): [string, number] {
    const code = `await mcpClient.readResource('prolog://templates/catalog')`;
    return [code, Order.AWAIT];
  };

  // prolog_get_sdk_resource
  javascriptGenerator.forBlock['prolog_get_sdk_resource'] = function(
    _block: Blockly.Block,
    _generator: typeof javascriptGenerator
  ): [string, number] {
    const code = `await mcpClient.readResource('prolog://sdk/templates')`;
    return [code, Order.AWAIT];
  };

  // prolog_template_dropdown
  javascriptGenerator.forBlock['prolog_template_dropdown'] = function(
    block: Blockly.Block,
    _generator: typeof javascriptGenerator
  ): [string, number] {
    const type = block.getFieldValue('TYPE');
    return [`'${type}'`, Order.ATOMIC];
  };

  // prolog_use_template
  javascriptGenerator.forBlock['prolog_use_template'] = function(
    block: Blockly.Block,
    generator: typeof javascriptGenerator
  ): string {
    const source = block.getFieldValue('SOURCE');
    const templateId = generator.valueToCode(block, 'TEMPLATE_ID', Order.ATOMIC) || "''";
    const sessionId = generator.valueToCode(block, 'SESSION_ID', Order.ATOMIC) || "''";
    
    if (source === 'sdk') {
      return `{
  const templateContent = await mcpClient.callTool('prolog_get_sdk_template_content', { templateId: ${templateId} });
  await mcpClient.callTool('prolog_assert_fact', { fact: templateContent.content, sessionId: ${sessionId} });
}\n`;
    } else {
      return `{
  const templates = await mcpClient.callTool('prolog_get_templates', {});
  const template = templates.templates?.find(t => t.id === ${templateId});
  if (template) {
    await mcpClient.callTool('prolog_consult_file', { filePath: template.path, sessionId: ${sessionId} });
  }
}\n`;
    }
  };
}
