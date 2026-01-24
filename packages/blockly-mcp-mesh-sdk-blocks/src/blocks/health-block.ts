/**
 * MCP Health Block
 * Blocks for health checking MCP servers
 */

import { getServerDropdownOptions } from '../catalog/server-catalog';

/**
 * Health check single server block
 */
export const healthCheckServerBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("💚 Health Check")
            .appendField(new (globalThis as any).Blockly.FieldDropdown(getServerDropdownOptions), "SERVER_ID");
        
        this.setOutput(true, "HealthResult");
        this.setColour(160);
        this.setTooltip("Check health status of an MCP server");
        this.setHelpUrl("https://docs.alephscript.org/mcp/health");
    }
};

/**
 * Health check all servers block
 */
export const healthCheckAllServersBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("💚💚 Health Check ALL");
        
        this.setOutput(true, "HealthResults");
        this.setColour(160);
        this.setTooltip("Check health status of all MCP servers");
        this.setHelpUrl("https://docs.alephscript.org/mcp/health");
    }
};

/**
 * Get server status block
 */
export const getServerStatusBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("📊 Get Status")
            .appendField(new (globalThis as any).Blockly.FieldDropdown([
                ["Specific Server", "specific"],
                ["All Servers", "all"]
            ]), "MODE");
        
        this.appendValueInput("SERVER_ID")
            .setCheck(["String", "MCPServer"])
            .appendField("server");
        
        this.setInputsInline(true);
        this.setOutput(true, "ServerStatus");
        this.setColour(200);
        this.setTooltip("Get status of MCP server(s)");
        this.setHelpUrl("https://docs.alephscript.org/mcp/status");
    }
};

/**
 * Server status property block
 */
export const serverStatusPropertyBlock = {
    init: function(this: any) {
        this.appendValueInput("STATUS")
            .setCheck("ServerStatus")
            .appendField("get");
        
        this.appendDummyInput()
            .appendField(new (globalThis as any).Blockly.FieldDropdown([
                ["status", "status"],
                ["pid", "pid"],
                ["port", "port"],
                ["uptime", "uptime"],
                ["restart count", "restartCount"],
                ["name", "name"],
                ["id", "id"]
            ]), "PROPERTY");
        
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(200);
        this.setTooltip("Get a property from server status");
        this.setHelpUrl("https://docs.alephscript.org/mcp/status");
    }
};

/**
 * Wait for server ready block
 */
export const waitForServerReadyBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("⏳ Wait for")
            .appendField(new (globalThis as any).Blockly.FieldDropdown(getServerDropdownOptions), "SERVER_ID")
            .appendField("ready");
        
        this.appendValueInput("TIMEOUT")
            .setCheck("Number")
            .appendField("timeout (ms)");
        
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip("Wait until server is ready or timeout");
        this.setHelpUrl("https://docs.alephscript.org/mcp/health");
    }
};

/**
 * Server is running condition block
 */
export const serverIsRunningBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("is")
            .appendField(new (globalThis as any).Blockly.FieldDropdown(getServerDropdownOptions), "SERVER_ID")
            .appendField("running?");
        
        this.setOutput(true, "Boolean");
        this.setColour(210);
        this.setTooltip("Check if server is currently running");
        this.setHelpUrl("https://docs.alephscript.org/mcp/health");
    }
};

// Register blocks when Blockly is available
export function registerHealthBlocks(): void {
    const Blockly = (globalThis as any).Blockly;
    if (!Blockly) return;
    
    Blockly.Blocks['mcp_health_check'] = healthCheckServerBlock;
    Blockly.Blocks['mcp_health_check_all'] = healthCheckAllServersBlock;
    Blockly.Blocks['mcp_get_status'] = getServerStatusBlock;
    Blockly.Blocks['mcp_status_property'] = serverStatusPropertyBlock;
    Blockly.Blocks['mcp_wait_ready'] = waitForServerReadyBlock;
    Blockly.Blocks['mcp_is_running'] = serverIsRunningBlock;
}


export default {
    healthCheckServerBlock,
    healthCheckAllServersBlock,
    getServerStatusBlock,
    serverStatusPropertyBlock,
    waitForServerReadyBlock,
    serverIsRunningBlock,
    registerHealthBlocks
};
