/**
 * Integration Tests for blockly-prolog-editor-blocks
 */

import * as Blockly from 'blockly';
import { javascriptGenerator } from 'blockly/javascript';
import {
  registerPrologBlocks,
  allPrologBlocks,
  allPrologBlockTypes,
  PROLOG_BLOCKS_VERSION,
  PROLOG_BLOCKS_TOTAL,
  PROLOG_BLOCKS_CATEGORIES
} from '../index';

describe('blockly-prolog-editor-blocks Integration', () => {
  beforeAll(() => {
    registerPrologBlocks();
  });

  describe('Package Exports', () => {
    it('should export package metadata', () => {
      expect(PROLOG_BLOCKS_VERSION).toBe('1.0.0');
      expect(PROLOG_BLOCKS_TOTAL).toBe(38);
      expect(PROLOG_BLOCKS_CATEGORIES).toBe(5);
    });

    it('allPrologBlocks should match PROLOG_BLOCKS_TOTAL', () => {
      expect(allPrologBlocks.length).toBe(PROLOG_BLOCKS_TOTAL);
    });

    it('allPrologBlockTypes should match allPrologBlocks', () => {
      expect(allPrologBlockTypes.length).toBe(allPrologBlocks.length);
    });
  });

  describe('Block Registration', () => {
    it('should register all 38 blocks with Blockly', () => {
      allPrologBlockTypes.forEach(type => {
        expect(Blockly.Blocks[type]).toBeDefined();
      });
    });
  });

  describe('Generator Registration', () => {
    it('should register generators for all blocks', () => {
      allPrologBlockTypes.forEach(type => {
        expect(javascriptGenerator.forBlock[type]).toBeDefined();
      });
    });
  });

  describe('Block Categories Distribution', () => {
    it('should have correct block distribution', () => {
      const sessionBlocks = allPrologBlockTypes.filter(t => 
        t.includes('session') || t === 'prolog_create_session_simple'
      );
      const queryBlocks = allPrologBlockTypes.filter(t => 
        t.includes('query') || t.includes('assert') || t.includes('retract') || 
        t.includes('decidir') || t.includes('bindings')
      );
      const kbBlocks = allPrologBlockTypes.filter(t => 
        t.includes('consult') || t.includes('rules') || t.includes('knowledge') || 
        t.includes('export') || t.includes('clear')
      );
      const templateBlocks = allPrologBlockTypes.filter(t => 
        t.includes('template') || t.includes('sdk')
      );
      const telemetryBlocks = allPrologBlockTypes.filter(t => 
        t.includes('telemetry') || t.includes('sensor') || t.includes('sbr') || 
        t.includes('iot') || t.includes('threshold')
      );
      
      // These may overlap so we just verify they exist
      expect(sessionBlocks.length).toBeGreaterThan(0);
      expect(queryBlocks.length).toBeGreaterThan(0);
      expect(kbBlocks.length).toBeGreaterThan(0);
      expect(templateBlocks.length).toBeGreaterThan(0);
      expect(telemetryBlocks.length).toBeGreaterThan(0);
    });
  });

  describe('MCP Tool Mapping', () => {
    it('blocks should map to MCPPrologServer tools', () => {
      const mcpTools = [
        'prolog_create_session',
        'prolog_list_sessions',
        'prolog_destroy_session',
        'prolog_query',
        'prolog_assert_fact',
        'prolog_consult_file',
        'prolog_get_templates',
        'prolog_load_rules_from_db',
        'prolog_save_rule_to_db',
        'prolog_list_sdk_templates',
        'prolog_get_sdk_template_content',
        'prolog_get_telemetry_status'
      ];

      mcpTools.forEach(tool => {
        expect(Blockly.Blocks[tool]).toBeDefined();
      });
    });
  });

  describe('Teatro Integration Blocks', () => {
    it('should have Teatro-specific blocks', () => {
      expect(Blockly.Blocks['prolog_decidir_accion']).toBeDefined();
      expect(Blockly.Blocks['prolog_consult_brain']).toBeDefined();
    });
  });

  describe('IoT Integration Blocks', () => {
    it('should have IoT/SBR blocks', () => {
      expect(Blockly.Blocks['prolog_sbr_reasoning']).toBeDefined();
      expect(Blockly.Blocks['prolog_telemetry_to_facts']).toBeDefined();
      expect(Blockly.Blocks['prolog_iot_event_handler']).toBeDefined();
    });
  });
});
