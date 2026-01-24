/**
 * MCP Config Block
 * Blocks for server configuration
 */

/**
 * Server config block
 */
export const serverConfigBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("⚙️ Server Config");
        
        this.appendValueInput("PORT")
            .setCheck("Number")
            .appendField("port");
        
        this.appendValueInput("ARGS")
            .setCheck("Array")
            .appendField("args");
        
        this.appendDummyInput()
            .appendField("auto-restart")
            .appendField(new (globalThis as any).Blockly.FieldCheckbox("FALSE"), "AUTO_RESTART");
        
        this.setOutput(true, "MCPServerConfig");
        this.setColour(60);
        this.setTooltip("Custom server configuration");
        this.setHelpUrl("https://docs.alephscript.org/mcp/config");
    }
};

/**
 * Generate VS Code config block
 */
export const generateVSCodeConfigBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("📄 Generate VS Code MCP Config");
        
        this.appendDummyInput()
            .appendField("include descriptions")
            .appendField(new (globalThis as any).Blockly.FieldCheckbox("TRUE"), "INCLUDE_DESC");
        
        this.appendValueInput("OUTPUT_PATH")
            .setCheck("String")
            .appendField("output path");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(45);
        this.setTooltip("Generate .vscode/mcp.json configuration file");
        this.setHelpUrl("https://docs.alephscript.org/mcp/config");
    }
};

/**
 * Environment variable block
 */
export const envVarBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("ENV")
            .appendField(new (globalThis as any).Blockly.FieldTextInput("MY_VAR"), "KEY")
            .appendField("=")
            .appendField(new (globalThis as any).Blockly.FieldTextInput("value"), "VALUE");
        
        this.setOutput(true, "EnvVar");
        this.setColour(30);
        this.setTooltip("Environment variable key-value pair");
        this.setHelpUrl("https://docs.alephscript.org/mcp/config");
    }
};

/**
 * Environment map block
 */
export const envMapBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("🌍 Environment");
        
        this.appendStatementInput("VARS")
            .setCheck("EnvVar");
        
        this.setOutput(true, "EnvMap");
        this.setColour(30);
        this.setTooltip("Collection of environment variables");
        this.setHelpUrl("https://docs.alephscript.org/mcp/config");
    }
};

/**
 * Launcher URL block
 */
export const launcherUrlBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("🔗 Launcher at")
            .appendField(new (globalThis as any).Blockly.FieldTextInput("http://localhost"), "URL")
            .appendField(":")
            .appendField(new (globalThis as any).Blockly.FieldNumber(3050, 1024, 65535), "PORT");
        
        this.setOutput(true, "LauncherEndpoint");
        this.setColour(330);
        this.setTooltip("MCPLauncherServer endpoint");
        this.setHelpUrl("https://docs.alephscript.org/mcp/launcher");
    }
};

/**
 * Health check interval block
 */
export const healthCheckIntervalBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("health check every")
            .appendField(new (globalThis as any).Blockly.FieldNumber(30000, 1000, 3600000), "INTERVAL")
            .appendField("ms");
        
        this.setOutput(true, "Number");
        this.setColour(160);
        this.setTooltip("Health check interval in milliseconds");
        this.setHelpUrl("https://docs.alephscript.org/mcp/config");
    }
};

/**
 * Command args block
 */
export const commandArgsBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("args:")
            .appendField(new (globalThis as any).Blockly.FieldTextInput("--verbose --debug"), "ARGS");
        
        this.setOutput(true, "Array");
        this.setColour(200);
        this.setTooltip("Command line arguments (space separated)");
        this.setHelpUrl("https://docs.alephscript.org/mcp/config");
    }
};

// Register blocks when Blockly is available
export function registerConfigBlocks(): void {
    const Blockly = (globalThis as any).Blockly;
    if (!Blockly) return;
    
    Blockly.Blocks['mcp_server_config'] = serverConfigBlock;
    Blockly.Blocks['mcp_generate_vscode_config'] = generateVSCodeConfigBlock;
    Blockly.Blocks['mcp_env_var'] = envVarBlock;
    Blockly.Blocks['mcp_env_map'] = envMapBlock;
    Blockly.Blocks['mcp_launcher_url'] = launcherUrlBlock;
    Blockly.Blocks['mcp_health_check_interval'] = healthCheckIntervalBlock;
    Blockly.Blocks['mcp_command_args'] = commandArgsBlock;
}

export default {
    serverConfigBlock,
    generateVSCodeConfigBlock,
    envVarBlock,
    envMapBlock,
    launcherUrlBlock,
    healthCheckIntervalBlock,
    commandArgsBlock,
    registerConfigBlocks
};
