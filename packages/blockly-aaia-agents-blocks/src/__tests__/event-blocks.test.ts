/**
 * Tests for AAIA Event Blocks
 */

import * as Blockly from 'blockly';
import { registerEventBlocks } from '../blocks/event-block';
import { registerEventGenerators } from '../generators/javascript/event-generators';

// Mock Blockly for testing
(globalThis as any).Blockly = Blockly;

describe('AAIA Event Blocks', () => {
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
        
        registerEventBlocks();
        registerEventGenerators(javascriptGenerator);
    });

    afterEach(() => {
        workspace.dispose();
    });

    describe('Block Definitions', () => {
        test('aaia_on_fia_step block is defined', () => {
            expect(Blockly.Blocks['aaia_on_fia_step']).toBeDefined();
        });

        test('aaia_on_percepto block is defined', () => {
            expect(Blockly.Blocks['aaia_on_percepto']).toBeDefined();
        });

        test('aaia_on_eferencia block is defined', () => {
            expect(Blockly.Blocks['aaia_on_eferencia']).toBeDefined();
        });

        test('aaia_on_mundo_state block is defined', () => {
            expect(Blockly.Blocks['aaia_on_mundo_state']).toBeDefined();
        });

        test('aaia_on_session_created block is defined', () => {
            expect(Blockly.Blocks['aaia_on_session_created']).toBeDefined();
        });

        test('aaia_on_session_destroyed block is defined', () => {
            expect(Blockly.Blocks['aaia_on_session_destroyed']).toBeDefined();
        });

        test('aaia_event_data block is defined', () => {
            expect(Blockly.Blocks['aaia_event_data']).toBeDefined();
        });

        test('aaia_join_room block is defined', () => {
            expect(Blockly.Blocks['aaia_join_room']).toBeDefined();
        });

        test('aaia_leave_room block is defined', () => {
            expect(Blockly.Blocks['aaia_leave_room']).toBeDefined();
        });

        test('aaia_remove_listener block is defined', () => {
            expect(Blockly.Blocks['aaia_remove_listener']).toBeDefined();
        });
    });

    describe('Code Generators', () => {
        test('aaia_on_fia_step generator is registered', () => {
            expect(javascriptGenerator.forBlock['aaia_on_fia_step']).toBeDefined();
        });

        test('aaia_on_percepto generator is registered', () => {
            expect(javascriptGenerator.forBlock['aaia_on_percepto']).toBeDefined();
        });

        test('aaia_event_data generator is registered', () => {
            expect(javascriptGenerator.forBlock['aaia_event_data']).toBeDefined();
        });
    });

    describe('Block Creation', () => {
        test('can create aaia_on_fia_step block', () => {
            const block = workspace.newBlock('aaia_on_fia_step');
            expect(block).toBeDefined();
            expect(block.type).toBe('aaia_on_fia_step');
        });

        test('can create aaia_event_data block', () => {
            const block = workspace.newBlock('aaia_event_data');
            expect(block).toBeDefined();
            expect(block.type).toBe('aaia_event_data');
        });

        test('can create aaia_join_room block', () => {
            const block = workspace.newBlock('aaia_join_room');
            expect(block).toBeDefined();
            expect(block.type).toBe('aaia_join_room');
        });
    });
});
