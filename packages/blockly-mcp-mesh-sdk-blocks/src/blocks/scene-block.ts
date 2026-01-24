/**
 * MCP Scene Block
 * Blocks for designing orchestration scenes
 */

/**
 * Scene definition block - container for scene steps
 */
export const sceneBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("🎬 Scene")
            .appendField(new (globalThis as any).Blockly.FieldTextInput("My Scene"), "SCENE_NAME");
        
        this.appendStatementInput("STEPS")
            .setCheck(null)
            .appendField("steps");
        
        this.appendDummyInput()
            .appendField("on error:")
            .appendField(new (globalThis as any).Blockly.FieldDropdown([
                ["stop", "stop"],
                ["continue", "continue"],
                ["rollback", "rollback"]
            ]), "ON_ERROR");
        
        this.setColour(330);
        this.setTooltip("Define a scene with ordered steps for server orchestration");
        this.setHelpUrl("https://docs.alephscript.org/mcp/scenes");
    }
};

/**
 * Scene step block - individual step in a scene
 */
export const sceneStepBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("📍 Step")
            .appendField(new (globalThis as any).Blockly.FieldTextInput("Step 1"), "STEP_NAME");
        
        this.appendStatementInput("ACTIONS")
            .setCheck(null)
            .appendField("do");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(300);
        this.setTooltip("A step in the scene containing actions");
        this.setHelpUrl("https://docs.alephscript.org/mcp/scenes");
    }
};

/**
 * Parallel execution block
 */
export const parallelBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("⚡ In Parallel");
        
        this.appendStatementInput("ACTIONS")
            .setCheck(null);
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip("Execute actions in parallel");
        this.setHelpUrl("https://docs.alephscript.org/mcp/scenes");
    }
};

/**
 * Sequential execution block
 */
export const sequentialBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("📋 Sequential");
        
        this.appendStatementInput("ACTIONS")
            .setCheck(null);
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(230);
        this.setTooltip("Execute actions sequentially");
        this.setHelpUrl("https://docs.alephscript.org/mcp/scenes");
    }
};

/**
 * Condition block for scenes
 */
export const sceneConditionBlock = {
    init: function(this: any) {
        this.appendValueInput("CONDITION")
            .setCheck("Boolean")
            .appendField("❓ If");
        
        this.appendStatementInput("THEN")
            .setCheck(null)
            .appendField("then");
        
        this.appendStatementInput("ELSE")
            .setCheck(null)
            .appendField("else");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(210);
        this.setTooltip("Conditional execution in scene");
        this.setHelpUrl("https://docs.alephscript.org/mcp/scenes");
    }
};

/**
 * Delay block
 */
export const delayBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("⏱️ Wait")
            .appendField(new (globalThis as any).Blockly.FieldNumber(1000, 0, 300000), "DURATION")
            .appendField("ms");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip("Wait for specified duration");
        this.setHelpUrl("https://docs.alephscript.org/mcp/scenes");
    }
};

/**
 * Log message block
 */
export const logBlock = {
    init: function(this: any) {
        this.appendValueInput("MESSAGE")
            .setCheck(["String", "Number", "Boolean"])
            .appendField("📝 Log")
            .appendField(new (globalThis as any).Blockly.FieldDropdown([
                ["info", "info"],
                ["warn", "warn"],
                ["error", "error"],
                ["debug", "debug"]
            ]), "LEVEL");
        
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(60);
        this.setTooltip("Log a message during scene execution");
        this.setHelpUrl("https://docs.alephscript.org/mcp/scenes");
    }
};

/**
 * Retry block
 */
export const retryBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("🔁 Retry")
            .appendField(new (globalThis as any).Blockly.FieldNumber(3, 1, 10), "MAX_RETRIES")
            .appendField("times");
        
        this.appendStatementInput("ACTION")
            .setCheck(null)
            .appendField("action");
        
        this.appendValueInput("DELAY")
            .setCheck("Number")
            .appendField("delay between (ms)");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(45);
        this.setTooltip("Retry an action multiple times on failure");
        this.setHelpUrl("https://docs.alephscript.org/mcp/scenes");
    }
};

// Register blocks when Blockly is available
export function registerSceneBlocks(): void {
    const Blockly = (globalThis as any).Blockly;
    if (!Blockly) return;
    
    Blockly.Blocks['mcp_scene'] = sceneBlock;
    Blockly.Blocks['mcp_scene_step'] = sceneStepBlock;
    Blockly.Blocks['mcp_parallel'] = parallelBlock;
    Blockly.Blocks['mcp_sequential'] = sequentialBlock;
    Blockly.Blocks['mcp_scene_condition'] = sceneConditionBlock;
    Blockly.Blocks['mcp_delay'] = delayBlock;
    Blockly.Blocks['mcp_log'] = logBlock;
    Blockly.Blocks['mcp_retry'] = retryBlock;
}

export default {
    sceneBlock,
    sceneStepBlock,
    parallelBlock,
    sequentialBlock,
    sceneConditionBlock,
    delayBlock,
    logBlock,
    retryBlock,
    registerSceneBlocks
};
