/**
 * Tests for Template Blocks
 */

import * as Blockly from 'blockly';
import { templateBlocks, registerTemplateBlocks } from '../blocks/template-blocks';

describe('Template Blocks', () => {
  beforeAll(() => {
    registerTemplateBlocks();
  });

  describe('Block Definitions', () => {
    it('should define 8 template blocks', () => {
      expect(templateBlocks).toHaveLength(8);
    });

    it('should have correct block types', () => {
      const expectedTypes = [
        'prolog_get_templates',
        'prolog_get_template_content',
        'prolog_list_sdk_templates',
        'prolog_get_sdk_template_content',
        'prolog_get_templates_resource',
        'prolog_get_sdk_resource',
        'prolog_template_dropdown',
        'prolog_use_template'
      ];
      
      const actualTypes = templateBlocks.map(b => b.type);
      expect(actualTypes).toEqual(expectedTypes);
    });

    it('prolog_get_templates should output Array', () => {
      const block = templateBlocks.find(b => b.type === 'prolog_get_templates');
      expect(block).toBeDefined();
      expect(block!.output).toBe('Array');
    });

    it('prolog_template_dropdown should have template type options', () => {
      const block = templateBlocks.find(b => b.type === 'prolog_template_dropdown');
      expect(block).toBeDefined();
      const typeField = block!.args0!.find(a => a.name === 'TYPE');
      expect(typeField).toBeDefined();
      expect((typeField as any).options).toContainEqual(['brain (character)', 'brain']);
      expect((typeField as any).options).toContainEqual(['iot (sensors)', 'iot']);
    });

    it('prolog_use_template should have SOURCE dropdown', () => {
      const block = templateBlocks.find(b => b.type === 'prolog_use_template');
      expect(block).toBeDefined();
      const sourceField = block!.args0!.find(a => a.name === 'SOURCE');
      expect(sourceField).toBeDefined();
      expect((sourceField as any).options).toEqual([
        ['local', 'local'],
        ['SDK', 'sdk']
      ]);
    });

    it('resource blocks should reference prolog:// URIs', () => {
      const resourceBlocks = ['prolog_get_templates_resource', 'prolog_get_sdk_resource'];
      resourceBlocks.forEach(type => {
        const block = templateBlocks.find(b => b.type === type);
        expect(block).toBeDefined();
        expect(block!.tooltip).toContain('prolog://');
      });
    });
  });

  describe('Block Registration', () => {
    it('should register all blocks with Blockly', () => {
      templateBlocks.forEach(block => {
        expect(Blockly.Blocks[block.type]).toBeDefined();
      });
    });
  });

  describe('Block Colors', () => {
    it('all template blocks should have colour 45', () => {
      templateBlocks.forEach(block => {
        expect(block.colour).toBe(45);
      });
    });
  });
});
