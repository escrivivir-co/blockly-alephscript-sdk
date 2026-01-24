/**
 * MCP Launcher Block
 * Blocks for launching and stopping MCP servers
 */

import { getServerDropdownOptions } from '../catalog/server-catalog';

/**
 * Launch single MCP server block
 */
export const launchServerBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("🚀 Launch Server")
            .appendField(new (globalThis as any).Blockly.FieldDropdown(getServerDropdownOptions), "SERVER_ID");
        
        this.appendValueInput("CUSTOM_PORT")
            .setCheck("Number")
            .appendField("port (optional)");
        
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(120);
        this.setTooltip("Launch an MCP server with optional custom port");
        this.setHelpUrl("https://docs.alephscript.org/mcp/launcher");
    }
};

/**
 * Stop MCP server block
 */
export const stopServerBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("🛑 Stop Server")
            .appendField(new (globalThis as any).Blockly.FieldDropdown(getServerDropdownOptions), "SERVER_ID");
        
        this.appendDummyInput()
            .appendField("graceful")
            .appendField(new (globalThis as any).Blockly.FieldCheckbox("TRUE"), "GRACEFUL");
        
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(0);
        this.setTooltip("Stop a running MCP server");
        this.setHelpUrl("https://docs.alephscript.org/mcp/launcher");
    }
};

/**
 * Restart MCP server block
 */
export const restartServerBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("🔄 Restart Server")
            .appendField(new (globalThis as any).Blockly.FieldDropdown(getServerDropdownOptions), "SERVER_ID");
        
        this.appendDummyInput()
            .appendField("graceful")
            .appendField(new (globalThis as any).Blockly.FieldCheckbox("TRUE"), "GRACEFUL");
        
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(45);
        this.setTooltip("Restart an MCP server (stop and start)");
        this.setHelpUrl("https://docs.alephscript.org/mcp/launcher");
    }
};

/**
 * Launch all servers block
 */
export const launchAllServersBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("🚀🚀 Launch ALL Servers");
        
        this.appendDummyInput()
            .appendField("health check")
            .appendField(new (globalThis as any).Blockly.FieldCheckbox("TRUE"), "HEALTH_CHECK");
        
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(160);
        this.setTooltip("Launch all configured MCP servers");
        this.setHelpUrl("https://docs.alephscript.org/mcp/launcher");
    }
};

/**
 * Launch server with custom config block
 */
export const launchServerWithConfigBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("🚀 Launch Server")
            .appendField(new (globalThis as any).Blockly.FieldDropdown(getServerDropdownOptions), "SERVER_ID");
        
        this.appendValueInput("CONFIG")
            .setCheck("MCPServerConfig")
            .appendField("with config");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(120);
        this.setTooltip("Launch an MCP server with custom configuration");
        this.setHelpUrl("https://docs.alephscript.org/mcp/launcher");
    }
};

// Register blocks when Blockly is available
export function registerLauncherBlocks(): void {
    const Blockly = (globalThis as any).Blockly;
    if (!Blockly) return;
    
    Blockly.Blocks['mcp_launch_server'] = launchServerBlock;
    Blockly.Blocks['mcp_stop_server'] = stopServerBlock;
    Blockly.Blocks['mcp_restart_server'] = restartServerBlock;
    Blockly.Blocks['mcp_launch_all_servers'] = launchAllServersBlock;
    Blockly.Blocks['mcp_launch_server_with_config'] = launchServerWithConfigBlock;
}

export default {
    launchServerBlock,
    stopServerBlock,
    restartServerBlock,
    launchAllServersBlock,
    launchServerWithConfigBlock,
    registerLauncherBlocks
};
