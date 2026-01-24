/**
 * Tests for Session Blocks
 */

import * as Blockly from 'blockly';
import { sessionBlocks, registerSessionBlocks } from '../blocks/session-blocks';

describe('Session Blocks', () => {
  beforeAll(() => {
    registerSessionBlocks();
  });

  describe('Block Definitions', () => {
    it('should define 6 session blocks', () => {
      expect(sessionBlocks).toHaveLength(6);
    });

    it('should have correct block types', () => {
      const expectedTypes = [
        'prolog_create_session',
        'prolog_create_session_simple',
        'prolog_list_sessions',
        'prolog_destroy_session',
        'prolog_get_session_resource',
        'prolog_session_lifecycle'
      ];
      
      const actualTypes = sessionBlocks.map(b => b.type);
      expect(actualTypes).toEqual(expectedTypes);
    });

    it('prolog_create_session should have SESSION_ID and TEMPLATE inputs', () => {
      const block = sessionBlocks.find(b => b.type === 'prolog_create_session');
      expect(block).toBeDefined();
      expect(block!.args0).toHaveLength(2);
      expect(block!.args0![0].name).toBe('SESSION_ID');
      expect(block!.args0![1].name).toBe('TEMPLATE');
    });

    it('prolog_list_sessions should have no inputs and Array output', () => {
      const block = sessionBlocks.find(b => b.type === 'prolog_list_sessions');
      expect(block).toBeDefined();
      expect(block!.args0).toBeUndefined();
      expect(block!.output).toBe('Array');
    });

    it('prolog_destroy_session should have previous and next statements', () => {
      const block = sessionBlocks.find(b => b.type === 'prolog_destroy_session');
      expect(block).toBeDefined();
      expect(block!.previousStatement).toBeNull();
      expect(block!.nextStatement).toBeNull();
    });

    it('prolog_session_lifecycle should have ACTION dropdown', () => {
      const block = sessionBlocks.find(b => b.type === 'prolog_session_lifecycle');
      expect(block).toBeDefined();
      const actionField = block!.args0!.find(a => a.name === 'ACTION');
      expect(actionField).toBeDefined();
      expect(actionField!.type).toBe('field_dropdown');
    });
  });

  describe('Block Registration', () => {
    it('should register all blocks with Blockly', () => {
      sessionBlocks.forEach(block => {
        expect(Blockly.Blocks[block.type]).toBeDefined();
      });
    });
  });

  describe('Block Colors', () => {
    it('all session blocks should have colour 160', () => {
      sessionBlocks.forEach(block => {
        expect(block.colour).toBe(160);
      });
    });
  });
});
