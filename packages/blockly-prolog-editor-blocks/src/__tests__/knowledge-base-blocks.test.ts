/**
 * Tests for Knowledge Base Blocks
 */

import * as Blockly from 'blockly';
import { knowledgeBaseBlocks, registerKnowledgeBaseBlocks } from '../blocks/knowledge-base-blocks';

describe('Knowledge Base Blocks', () => {
  beforeAll(() => {
    registerKnowledgeBaseBlocks();
  });

  describe('Block Definitions', () => {
    it('should define 8 knowledge base blocks', () => {
      expect(knowledgeBaseBlocks).toHaveLength(8);
    });

    it('should have correct block types', () => {
      const expectedTypes = [
        'prolog_consult_file',
        'prolog_consult_brain',
        'prolog_load_rules_from_db',
        'prolog_save_rule_to_db',
        'prolog_get_rules_resource',
        'prolog_load_knowledge_base',
        'prolog_export_rules',
        'prolog_clear_knowledge_base'
      ];
      
      const actualTypes = knowledgeBaseBlocks.map(b => b.type);
      expect(actualTypes).toEqual(expectedTypes);
    });

    it('prolog_consult_file should have FILE_PATH and SESSION_ID inputs', () => {
      const block = knowledgeBaseBlocks.find(b => b.type === 'prolog_consult_file');
      expect(block).toBeDefined();
      expect(block!.args0).toHaveLength(2);
      expect(block!.args0![0].name).toBe('FILE_PATH');
      expect(block!.args0![1].name).toBe('SESSION_ID');
    });

    it('prolog_consult_brain should have CHARACTER, OBRA_ID, SESSION_ID for Teatro', () => {
      const block = knowledgeBaseBlocks.find(b => b.type === 'prolog_consult_brain');
      expect(block).toBeDefined();
      expect(block!.args0).toHaveLength(3);
      expect(block!.args0![0].name).toBe('CHARACTER');
      expect(block!.args0![1].name).toBe('OBRA_ID');
      expect(block!.colour).toBe(300); // Teatro colour
    });

    it('prolog_load_rules_from_db should load from SQLite', () => {
      const block = knowledgeBaseBlocks.find(b => b.type === 'prolog_load_rules_from_db');
      expect(block).toBeDefined();
      expect(block!.tooltip).toContain('SQLite');
    });

    it('prolog_load_knowledge_base should have SOURCE dropdown', () => {
      const block = knowledgeBaseBlocks.find(b => b.type === 'prolog_load_knowledge_base');
      expect(block).toBeDefined();
      const sourceField = block!.args0!.find(a => a.name === 'SOURCE');
      expect(sourceField).toBeDefined();
      expect(sourceField!.type).toBe('field_dropdown');
      expect((sourceField as any).options).toEqual([
        ['file', 'file'],
        ['database', 'database'],
        ['both', 'both']
      ]);
    });
  });

  describe('Block Registration', () => {
    it('should register all blocks with Blockly', () => {
      knowledgeBaseBlocks.forEach(block => {
        expect(Blockly.Blocks[block.type]).toBeDefined();
      });
    });
  });

  describe('Block Colors', () => {
    it('most KB blocks should have colour 65', () => {
      const standardBlocks = knowledgeBaseBlocks.filter(b => b.type !== 'prolog_consult_brain');
      standardBlocks.forEach(block => {
        expect(block.colour).toBe(65);
      });
    });
  });
});
