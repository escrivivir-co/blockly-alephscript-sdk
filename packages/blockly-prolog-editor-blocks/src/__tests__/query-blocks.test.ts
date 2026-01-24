/**
 * Tests for Query Blocks
 */

import * as Blockly from 'blockly';
import { queryBlocks, registerQueryBlocks } from '../blocks/query-blocks';

describe('Query Blocks', () => {
  beforeAll(() => {
    registerQueryBlocks();
  });

  describe('Block Definitions', () => {
    it('should define 8 query blocks', () => {
      expect(queryBlocks).toHaveLength(8);
    });

    it('should have correct block types', () => {
      const expectedTypes = [
        'prolog_query',
        'prolog_query_with_limit',
        'prolog_assert_fact',
        'prolog_retract_fact',
        'prolog_query_all',
        'prolog_query_once',
        'prolog_decidir_accion',
        'prolog_bindings_extractor'
      ];
      
      const actualTypes = queryBlocks.map(b => b.type);
      expect(actualTypes).toEqual(expectedTypes);
    });

    it('prolog_query should have QUERY and SESSION_ID inputs', () => {
      const block = queryBlocks.find(b => b.type === 'prolog_query');
      expect(block).toBeDefined();
      expect(block!.args0).toHaveLength(2);
      expect(block!.args0![0].name).toBe('QUERY');
      expect(block!.args0![1].name).toBe('SESSION_ID');
    });

    it('prolog_query_with_limit should have LIMIT field', () => {
      const block = queryBlocks.find(b => b.type === 'prolog_query_with_limit');
      expect(block).toBeDefined();
      const limitField = block!.args0!.find(a => a.name === 'LIMIT');
      expect(limitField).toBeDefined();
      expect(limitField!.type).toBe('field_number');
    });

    it('prolog_assert_fact should be a statement block', () => {
      const block = queryBlocks.find(b => b.type === 'prolog_assert_fact');
      expect(block).toBeDefined();
      expect(block!.previousStatement).toBeNull();
      expect(block!.nextStatement).toBeNull();
    });

    it('prolog_decidir_accion should output String for Teatro integration', () => {
      const block = queryBlocks.find(b => b.type === 'prolog_decidir_accion');
      expect(block).toBeDefined();
      expect(block!.output).toBe('String');
      expect(block!.colour).toBe(300); // Teatro colour
    });
  });

  describe('Block Registration', () => {
    it('should register all blocks with Blockly', () => {
      queryBlocks.forEach(block => {
        expect(Blockly.Blocks[block.type]).toBeDefined();
      });
    });
  });

  describe('Block Colors', () => {
    it('most query blocks should have colour 230', () => {
      const standardBlocks = queryBlocks.filter(b => b.type !== 'prolog_decidir_accion');
      standardBlocks.forEach(block => {
        expect(block.colour).toBe(230);
      });
    });
  });
});
