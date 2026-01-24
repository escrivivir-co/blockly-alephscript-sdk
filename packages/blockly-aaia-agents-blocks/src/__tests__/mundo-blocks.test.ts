/**
 * Tests for AAIA Mundo Blocks
 */

import * as Blockly from 'blockly';
import { registerMundoBlocks } from '../blocks/mundo-block';
import { registerMundoGenerators } from '../generators/javascript/mundo-generators';

// Mock Blockly for testing
(globalThis as any).Blockly = Blockly;

describe('AAIA Mundo Blocks', () => {
    let workspace: Blockly.Workspace;
    let javascriptGenerator: any;

    beforeEach(() => {
        workspace = new Blockly.Workspace();
        javascriptGenerator = {
            ORDER_ATOMIC: 0,
            ORDER_AWAIT: 1,
            ORDER_MEMBER: 2,
            ORDER_RELATIONAL: 3,
            ORDER_FUNCTION_CALL: 4,
            forBlock: {},
            valueToCode: jest.fn().mockReturnValue("'test'"),
            statementToCode: jest.fn().mockReturnValue('  // statement\n')
        };
        
        registerMundoBlocks();
        registerMundoGenerators(javascriptGenerator);
    });

    afterEach(() => {
        workspace.dispose();
    });

    describe('Block Definitions', () => {
        test('aaia_query_mundo block is defined', () => {
            expect(Blockly.Blocks['aaia_query_mundo']).toBeDefined();
        });

        test('aaia_send_percepto block is defined', () => {
            expect(Blockly.Blocks['aaia_send_percepto']).toBeDefined();
        });

        test('aaia_percepto_type block is defined', () => {
            expect(Blockly.Blocks['aaia_percepto_type']).toBeDefined();
        });

        test('aaia_create_payload block is defined', () => {
            expect(Blockly.Blocks['aaia_create_payload']).toBeDefined();
        });

        test('aaia_mundo_property block is defined', () => {
            expect(Blockly.Blocks['aaia_mundo_property']).toBeDefined();
        });

        test('aaia_get_entity block is defined', () => {
            expect(Blockly.Blocks['aaia_get_entity']).toBeDefined();
        });

        test('aaia_list_entities block is defined', () => {
            expect(Blockly.Blocks['aaia_list_entities']).toBeDefined();
        });

        test('aaia_check_context block is defined', () => {
            expect(Blockly.Blocks['aaia_check_context']).toBeDefined();
        });

        test('aaia_get_context_value block is defined', () => {
            expect(Blockly.Blocks['aaia_get_context_value']).toBeDefined();
        });
    });

    describe('Code Generators', () => {
        test('aaia_query_mundo generator is registered', () => {
            expect(javascriptGenerator.forBlock['aaia_query_mundo']).toBeDefined();
        });

        test('aaia_send_percepto generator is registered', () => {
            expect(javascriptGenerator.forBlock['aaia_send_percepto']).toBeDefined();
        });

        test('aaia_get_entity generator is registered', () => {
            expect(javascriptGenerator.forBlock['aaia_get_entity']).toBeDefined();
        });
    });

    describe('Block Creation', () => {
        test('can create aaia_query_mundo block', () => {
            const block = workspace.newBlock('aaia_query_mundo');
            expect(block).toBeDefined();
            expect(block.type).toBe('aaia_query_mundo');
        });

        test('can create aaia_send_percepto block', () => {
            const block = workspace.newBlock('aaia_send_percepto');
            expect(block).toBeDefined();
            expect(block.type).toBe('aaia_send_percepto');
        });
    });
});
