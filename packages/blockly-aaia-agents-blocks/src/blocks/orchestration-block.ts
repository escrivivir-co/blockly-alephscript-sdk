/**
 * AAIA Orchestration Blocks
 * Blocks for composing complex agent scenarios and cognitive workflows
 */

// Block: Agent Scenario
export const agentScenarioBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("🎬 Agent Scenario")
            .appendField(new (globalThis as any).Blockly.FieldTextInput("My Scenario"), "SCENARIO_NAME");
        
        this.appendStatementInput("SETUP")
            .setCheck(null)
            .appendField("setup");
        
        this.appendStatementInput("RUN")
            .setCheck(null)
            .appendField("run");
        
        this.appendStatementInput("TEARDOWN")
            .setCheck(null)
            .appendField("teardown");
        
        this.setColour(45);
        this.setTooltip("Define a complete agent scenario with setup, run, and teardown phases");
        this.setHelpUrl("https://docs.alephscript.org/aaia/scenarios");
    }
};

// Block: Cognitive Cycle
export const cognitiveCycleBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("🧠 Cognitive Cycle")
            .appendField("iterations")
            .appendField(new (globalThis as any).Blockly.FieldNumber(10, 1, 1000), "ITERATIONS");
        
        this.appendValueInput("SESSION")
            .setCheck("AAIASession")
            .appendField("in session");
        
        this.appendStatementInput("PER_CYCLE")
            .setCheck(null)
            .appendField("per cycle");
        
        this.appendDummyInput()
            .appendField("delay between cycles (ms)")
            .appendField(new (globalThis as any).Blockly.FieldNumber(100, 0, 10000), "DELAY");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(45);
        this.setTooltip("Run cognitive cycles on all FIAs in a session");
        this.setHelpUrl("https://docs.alephscript.org/aaia/cognitive");
    }
};

// Block: Until Condition
export const untilConditionBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("🔄 Run Until");
        
        this.appendValueInput("CONDITION")
            .setCheck("Boolean")
            .appendField("condition");
        
        this.appendStatementInput("DO")
            .setCheck(null)
            .appendField("do");
        
        this.appendDummyInput()
            .appendField("max iterations")
            .appendField(new (globalThis as any).Blockly.FieldNumber(100, 1, 10000), "MAX_ITERATIONS");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(45);
        this.setTooltip("Run actions until a condition is met");
        this.setHelpUrl("https://docs.alephscript.org/aaia/scenarios");
    }
};

// Block: Parallel Agents
export const parallelAgentsBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("⚡ Run Agents in Parallel");
        
        this.appendStatementInput("AGENTS")
            .setCheck(null)
            .appendField("agents");
        
        this.appendDummyInput()
            .appendField("wait for")
            .appendField(new (globalThis as any).Blockly.FieldDropdown([
                ["all to complete", "all"],
                ["any to complete", "any"],
                ["first success", "first_success"]
            ]), "WAIT_MODE");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(45);
        this.setTooltip("Run multiple agent operations in parallel");
        this.setHelpUrl("https://docs.alephscript.org/aaia/scenarios");
    }
};

// Block: Checkpoint
export const checkpointBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("📍 Checkpoint")
            .appendField(new (globalThis as any).Blockly.FieldTextInput("checkpoint_1"), "NAME");
        
        this.appendValueInput("SESSION")
            .setCheck("AAIASession")
            .appendField("save session");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(45);
        this.setTooltip("Save a checkpoint of the current session state");
        this.setHelpUrl("https://docs.alephscript.org/aaia/scenarios");
    }
};

// Block: Restore Checkpoint
export const restoreCheckpointBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("⏮️ Restore Checkpoint")
            .appendField(new (globalThis as any).Blockly.FieldTextInput("checkpoint_1"), "NAME");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(45);
        this.setTooltip("Restore a session from a saved checkpoint");
        this.setHelpUrl("https://docs.alephscript.org/aaia/scenarios");
    }
};

// Block: Log Agent State
export const logAgentStateBlock = {
    init: function(this: any) {
        this.appendValueInput("FIA")
            .setCheck("FIA")
            .appendField("📝 Log state of");
        
        this.appendDummyInput()
            .appendField("level")
            .appendField(new (globalThis as any).Blockly.FieldDropdown([
                ["info", "info"],
                ["debug", "debug"],
                ["warn", "warn"]
            ]), "LEVEL");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(45);
        this.setTooltip("Log the current state of a FIA");
        this.setHelpUrl("https://docs.alephscript.org/aaia/scenarios");
    }
};

// Block: Assert Agent State
export const assertAgentStateBlock = {
    init: function(this: any) {
        this.appendValueInput("FIA")
            .setCheck("FIA")
            .appendField("✅ Assert");
        
        this.appendDummyInput()
            .appendField("state is")
            .appendField(new (globalThis as any).Blockly.FieldDropdown([
                ["PLAY", "PLAY"],
                ["PAUSE", "PAUSE"],
                ["STOP", "STOP"]
            ]), "EXPECTED_STATE");
        
        this.appendValueInput("MESSAGE")
            .setCheck("String")
            .appendField("message");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(45);
        this.setTooltip("Assert that a FIA is in the expected state");
        this.setHelpUrl("https://docs.alephscript.org/aaia/scenarios");
    }
};

// Block: Wait For Event
export const waitForEventBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("⏳ Wait for event")
            .appendField(new (globalThis as any).Blockly.FieldDropdown([
                ["FIA step", "fia_step"],
                ["Percepto", "percepto"],
                ["Eferencia", "eferencia"],
                ["Mundo state change", "mundo_state"]
            ]), "EVENT_TYPE");
        
        this.appendDummyInput()
            .appendField("timeout (ms)")
            .appendField(new (globalThis as any).Blockly.FieldNumber(5000, 100, 60000), "TIMEOUT");
        
        this.setOutput(true, "Object");
        this.setColour(45);
        this.setTooltip("Wait for a specific event to occur");
        this.setHelpUrl("https://docs.alephscript.org/aaia/scenarios");
    }
};

// Block: Delay
export const delayBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("⏱️ Wait")
            .appendField(new (globalThis as any).Blockly.FieldNumber(1000, 0, 60000), "DURATION")
            .appendField("ms");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(45);
        this.setTooltip("Wait for a specified duration");
        this.setHelpUrl("https://docs.alephscript.org/aaia/scenarios");
    }
};

// Register blocks
export function registerOrchestrationBlocks(): void {
    const Blockly = (globalThis as any).Blockly;
    if (!Blockly?.Blocks) return;
    
    Blockly.Blocks['aaia_agent_scenario'] = agentScenarioBlock;
    Blockly.Blocks['aaia_cognitive_cycle'] = cognitiveCycleBlock;
    Blockly.Blocks['aaia_until_condition'] = untilConditionBlock;
    Blockly.Blocks['aaia_parallel_agents'] = parallelAgentsBlock;
    Blockly.Blocks['aaia_checkpoint'] = checkpointBlock;
    Blockly.Blocks['aaia_restore_checkpoint'] = restoreCheckpointBlock;
    Blockly.Blocks['aaia_log_agent_state'] = logAgentStateBlock;
    Blockly.Blocks['aaia_assert_agent_state'] = assertAgentStateBlock;
    Blockly.Blocks['aaia_wait_for_event'] = waitForEventBlock;
    Blockly.Blocks['aaia_delay'] = delayBlock;
}

export default {
    agentScenarioBlock,
    cognitiveCycleBlock,
    untilConditionBlock,
    parallelAgentsBlock,
    checkpointBlock,
    restoreCheckpointBlock,
    logAgentStateBlock,
    assertAgentStateBlock,
    waitForEventBlock,
    delayBlock
};
