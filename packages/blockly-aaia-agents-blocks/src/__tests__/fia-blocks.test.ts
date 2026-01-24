/**
 * Tests for AAIA FIA Blocks
 */

import * as Blockly from 'blockly';
import { registerFiaBlocks } from '../blocks/fia-block';
import { registerFiaGenerators } from '../generators/javascript/fia-generators';

// Mock Blockly for testing
(globalThis as any).Blockly = Blockly;

describe('AAIA FIA Blocks', () => {
    let workspace: Blockly.Workspace;
    let javascriptGenerator: any;

    beforeEach(() => {
        workspace = new Blockly.Workspace();
        javascriptGenerator = {
            ORDER_ATOMIC: 0,
            ORDER_AWAIT: 1,
            ORDER_MEMBER: 2,
            forBlock: {},
            valueToCode: jest.fn().mockReturnValue("'test'"),
            statementToCode: jest.fn().mockReturnValue('  // statement\n')
        };
        
        registerFiaBlocks();
        registerFiaGenerators(javascriptGenerator);
    });

    afterEach(() => {
        workspace.dispose();
    });

    describe('Block Definitions', () => {
        test('aaia_list_fias block is defined', () => {
            expect(Blockly.Blocks['aaia_list_fias']).toBeDefined();
        });

        test('aaia_get_fia block is defined', () => {
            expect(Blockly.Blocks['aaia_get_fia']).toBeDefined();
        });

        test('aaia_set_fia_state block is defined', () => {
            expect(Blockly.Blocks['aaia_set_fia_state']).toBeDefined();
        });

        test('aaia_step_fia block is defined', () => {
            expect(Blockly.Blocks['aaia_step_fia']).toBeDefined();
        });

        test('aaia_play_all_fias block is defined', () => {
            expect(Blockly.Blocks['aaia_play_all_fias']).toBeDefined();
        });

        test('aaia_pause_all_fias block is defined', () => {
            expect(Blockly.Blocks['aaia_pause_all_fias']).toBeDefined();
        });

        test('aaia_stop_all_fias block is defined', () => {
            expect(Blockly.Blocks['aaia_stop_all_fias']).toBeDefined();
        });

        test('aaia_fia_property block is defined', () => {
            expect(Blockly.Blocks['aaia_fia_property']).toBeDefined();
        });

        test('aaia_fia_index block is defined', () => {
            expect(Blockly.Blocks['aaia_fia_index']).toBeDefined();
        });

        test('aaia_for_each_fia block is defined', () => {
            expect(Blockly.Blocks['aaia_for_each_fia']).toBeDefined();
        });
    });

    describe('Code Generators', () => {
        test('aaia_list_fias generator is registered', () => {
            expect(javascriptGenerator.forBlock['aaia_list_fias']).toBeDefined();
        });

        test('aaia_set_fia_state generator is registered', () => {
            expect(javascriptGenerator.forBlock['aaia_set_fia_state']).toBeDefined();
        });

        test('aaia_step_fia generator is registered', () => {
            expect(javascriptGenerator.forBlock['aaia_step_fia']).toBeDefined();
        });

        test('aaia_for_each_fia generator is registered', () => {
            expect(javascriptGenerator.forBlock['aaia_for_each_fia']).toBeDefined();
        });
    });

    describe('Block Creation', () => {
        test('can create aaia_list_fias block', () => {
            const block = workspace.newBlock('aaia_list_fias');
            expect(block).toBeDefined();
            expect(block.type).toBe('aaia_list_fias');
        });

        test('can create aaia_set_fia_state block', () => {
            const block = workspace.newBlock('aaia_set_fia_state');
            expect(block).toBeDefined();
            expect(block.type).toBe('aaia_set_fia_state');
        });

        test('can create aaia_step_fia block', () => {
            const block = workspace.newBlock('aaia_step_fia');
            expect(block).toBeDefined();
            expect(block.type).toBe('aaia_step_fia');
        });
    });
});
