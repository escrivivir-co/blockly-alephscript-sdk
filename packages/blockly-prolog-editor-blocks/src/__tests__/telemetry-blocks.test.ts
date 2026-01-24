/**
 * Tests for Telemetry Blocks
 */

import * as Blockly from 'blockly';
import { telemetryBlocks, registerTelemetryBlocks } from '../blocks/telemetry-blocks';

describe('Telemetry Blocks', () => {
  beforeAll(() => {
    registerTelemetryBlocks();
  });

  describe('Block Definitions', () => {
    it('should define 8 telemetry blocks', () => {
      expect(telemetryBlocks).toHaveLength(8);
    });

    it('should have correct block types', () => {
      const expectedTypes = [
        'prolog_get_telemetry_status',
        'prolog_get_telemetry_resource',
        'prolog_sensor_type_dropdown',
        'prolog_sbr_reasoning',
        'prolog_telemetry_to_facts',
        'prolog_telemetry_check_prompt',
        'prolog_iot_event_handler',
        'prolog_telemetry_threshold'
      ];
      
      const actualTypes = telemetryBlocks.map(b => b.type);
      expect(actualTypes).toEqual(expectedTypes);
    });

    it('prolog_get_telemetry_status should output Object', () => {
      const block = telemetryBlocks.find(b => b.type === 'prolog_get_telemetry_status');
      expect(block).toBeDefined();
      expect(block!.output).toBe('Object');
    });

    it('prolog_sensor_type_dropdown should have sensor type options', () => {
      const block = telemetryBlocks.find(b => b.type === 'prolog_sensor_type_dropdown');
      expect(block).toBeDefined();
      const typeField = block!.args0!.find(a => a.name === 'TYPE');
      expect(typeField).toBeDefined();
      expect((typeField as any).options).toContainEqual(['temperature', 'temperature']);
      expect((typeField as any).options).toContainEqual(['humidity', 'humidity']);
      expect((typeField as any).options).toContainEqual(['presence', 'presence']);
    });

    it('prolog_sbr_reasoning should combine telemetry with Prolog', () => {
      const block = telemetryBlocks.find(b => b.type === 'prolog_sbr_reasoning');
      expect(block).toBeDefined();
      expect(block!.tooltip).toContain('Sensor-Based Reasoning');
    });

    it('prolog_iot_event_handler should have HANDLER statement', () => {
      const block = telemetryBlocks.find(b => b.type === 'prolog_iot_event_handler');
      expect(block).toBeDefined();
      const handlerField = block!.args0!.find(a => a.name === 'HANDLER');
      expect(handlerField).toBeDefined();
      expect(handlerField!.type).toBe('input_statement');
    });

    it('prolog_telemetry_threshold should have OP comparison dropdown', () => {
      const block = telemetryBlocks.find(b => b.type === 'prolog_telemetry_threshold');
      expect(block).toBeDefined();
      expect(block!.output).toBe('Boolean');
      const opField = block!.args0!.find(a => a.name === 'OP');
      expect(opField).toBeDefined();
      expect((opField as any).options).toContainEqual(['>', 'gt']);
      expect((opField as any).options).toContainEqual(['<', 'lt']);
    });
  });

  describe('Block Registration', () => {
    it('should register all blocks with Blockly', () => {
      telemetryBlocks.forEach(block => {
        expect(Blockly.Blocks[block.type]).toBeDefined();
      });
    });
  });

  describe('Block Colors', () => {
    it('all telemetry blocks should have colour 330', () => {
      telemetryBlocks.forEach(block => {
        expect(block.colour).toBe(330);
      });
    });
  });
});
