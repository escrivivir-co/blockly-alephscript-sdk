/**
 * Tests for AAIA Session Blocks
 */

import * as Blockly from 'blockly';
import { registerSessionBlocks } from '../blocks/session-block';
import { registerSessionGenerators } from '../generators/javascript/session-generators';

// Mock Blockly for testing
(globalThis as any).Blockly = Blockly;

describe('AAIA Session Blocks', () => {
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
        
        registerSessionBlocks();
        registerSessionGenerators(javascriptGenerator);
    });

    afterEach(() => {
        workspace.dispose();
    });

    describe('Block Definitions', () => {
        test('aaia_create_session block is defined', () => {
            expect(Blockly.Blocks['aaia_create_session']).toBeDefined();
        });

        test('aaia_destroy_session block is defined', () => {
            expect(Blockly.Blocks['aaia_destroy_session']).toBeDefined();
        });

        test('aaia_list_sessions block is defined', () => {
            expect(Blockly.Blocks['aaia_list_sessions']).toBeDefined();
        });

        test('aaia_get_session block is defined', () => {
            expect(Blockly.Blocks['aaia_get_session']).toBeDefined();
        });

        test('aaia_session_id block is defined', () => {
            expect(Blockly.Blocks['aaia_session_id']).toBeDefined();
        });

        test('aaia_session_property block is defined', () => {
            expect(Blockly.Blocks['aaia_session_property']).toBeDefined();
        });

        test('aaia_with_session block is defined', () => {
            expect(Blockly.Blocks['aaia_with_session']).toBeDefined();
        });
    });

    describe('Code Generators', () => {
        test('aaia_create_session generator is registered', () => {
            expect(javascriptGenerator.forBlock['aaia_create_session']).toBeDefined();
        });

        test('aaia_destroy_session generator is registered', () => {
            expect(javascriptGenerator.forBlock['aaia_destroy_session']).toBeDefined();
        });

        test('aaia_list_sessions generator is registered', () => {
            expect(javascriptGenerator.forBlock['aaia_list_sessions']).toBeDefined();
        });

        test('aaia_with_session generator is registered', () => {
            expect(javascriptGenerator.forBlock['aaia_with_session']).toBeDefined();
        });
    });

    describe('Block Creation', () => {
        test('can create aaia_create_session block', () => {
            const block = workspace.newBlock('aaia_create_session');
            expect(block).toBeDefined();
            expect(block.type).toBe('aaia_create_session');
        });

        test('can create aaia_list_sessions block', () => {
            const block = workspace.newBlock('aaia_list_sessions');
            expect(block).toBeDefined();
            expect(block.type).toBe('aaia_list_sessions');
        });
    });
});
