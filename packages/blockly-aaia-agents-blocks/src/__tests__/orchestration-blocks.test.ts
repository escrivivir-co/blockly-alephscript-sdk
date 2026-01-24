/**
 * Tests for AAIA Orchestration Blocks
 */

import * as Blockly from 'blockly';
import { registerOrchestrationBlocks } from '../blocks/orchestration-block';
import { registerOrchestrationGenerators } from '../generators/javascript/orchestration-generators';

// Mock Blockly for testing
(globalThis as any).Blockly = Blockly;

describe('AAIA Orchestration Blocks', () => {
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
        
        registerOrchestrationBlocks();
        registerOrchestrationGenerators(javascriptGenerator);
    });

    afterEach(() => {
        workspace.dispose();
    });

    describe('Block Definitions', () => {
        test('aaia_agent_scenario block is defined', () => {
            expect(Blockly.Blocks['aaia_agent_scenario']).toBeDefined();
        });

        test('aaia_cognitive_cycle block is defined', () => {
            expect(Blockly.Blocks['aaia_cognitive_cycle']).toBeDefined();
        });

        test('aaia_parallel_agents block is defined', () => {
            expect(Blockly.Blocks['aaia_parallel_agents']).toBeDefined();
        });

        test('aaia_until_condition block is defined', () => {
            expect(Blockly.Blocks['aaia_until_condition']).toBeDefined();
        });

        test('aaia_delay block is defined', () => {
            expect(Blockly.Blocks['aaia_delay']).toBeDefined();
        });

        test('aaia_log_agent_state block is defined', () => {
            expect(Blockly.Blocks['aaia_log_agent_state']).toBeDefined();
        });

        test('aaia_assert_agent_state block is defined', () => {
            expect(Blockly.Blocks['aaia_assert_agent_state']).toBeDefined();
        });

        test('aaia_checkpoint block is defined', () => {
            expect(Blockly.Blocks['aaia_checkpoint']).toBeDefined();
        });

        test('aaia_restore_checkpoint block is defined', () => {
            expect(Blockly.Blocks['aaia_restore_checkpoint']).toBeDefined();
        });

        test('aaia_wait_for_event block is defined', () => {
            expect(Blockly.Blocks['aaia_wait_for_event']).toBeDefined();
        });
    });

    describe('Code Generators', () => {
        test('aaia_agent_scenario generator is registered', () => {
            expect(javascriptGenerator.forBlock['aaia_agent_scenario']).toBeDefined();
        });

        test('aaia_cognitive_cycle generator is registered', () => {
            expect(javascriptGenerator.forBlock['aaia_cognitive_cycle']).toBeDefined();
        });

        test('aaia_delay generator is registered', () => {
            expect(javascriptGenerator.forBlock['aaia_delay']).toBeDefined();
        });
    });

    describe('Block Creation', () => {
        test('can create aaia_agent_scenario block', () => {
            const block = workspace.newBlock('aaia_agent_scenario');
            expect(block).toBeDefined();
            expect(block.type).toBe('aaia_agent_scenario');
        });

        test('can create aaia_cognitive_cycle block', () => {
            const block = workspace.newBlock('aaia_cognitive_cycle');
            expect(block).toBeDefined();
            expect(block.type).toBe('aaia_cognitive_cycle');
        });

        test('can create aaia_delay block', () => {
            const block = workspace.newBlock('aaia_delay');
            expect(block).toBeDefined();
            expect(block.type).toBe('aaia_delay');
        });

        test('can create aaia_parallel_agents block', () => {
            const block = workspace.newBlock('aaia_parallel_agents');
            expect(block).toBeDefined();
            expect(block.type).toBe('aaia_parallel_agents');
        });
    });
});
