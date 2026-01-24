/**
 * MCP Port Block
 * Blocks for port management and availability checking
 */

/**
 * Check port availability block
 */
export const checkPortBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("🔌 Is port")
            .appendField(new (globalThis as any).Blockly.FieldNumber(3000, 1024, 65535), "PORT")
            .appendField("available?");
        
        this.setOutput(true, "Boolean");
        this.setColour(290);
        this.setTooltip("Check if a port is available");
        this.setHelpUrl("https://docs.alephscript.org/mcp/ports");
    }
};

/**
 * Check port with details block
 */
export const checkPortDetailsBlock = {
    init: function(this: any) {
        this.appendValueInput("PORT")
            .setCheck("Number")
            .appendField("🔌 Check port");
        
        this.appendDummyInput()
            .appendField("include details")
            .appendField(new (globalThis as any).Blockly.FieldCheckbox("TRUE"), "INCLUDE_DETAILS");
        
        this.setInputsInline(true);
        this.setOutput(true, "PortInfo");
        this.setColour(290);
        this.setTooltip("Check port availability with detailed info");
        this.setHelpUrl("https://docs.alephscript.org/mcp/ports");
    }
};

/**
 * Port number block
 */
export const portNumberBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("port")
            .appendField(new (globalThis as any).Blockly.FieldNumber(3000, 1024, 65535), "PORT");
        
        this.setOutput(true, "Number");
        this.setColour(230);
        this.setTooltip("A port number");
        this.setHelpUrl("https://docs.alephscript.org/mcp/ports");
    }
};

/**
 * Server default port block
 */
export const serverDefaultPortBlock = {
    init: function(this: any) {
        const Blockly = (globalThis as any).Blockly;
        
        this.appendDummyInput()
            .appendField("default port of")
            .appendField(new Blockly.FieldDropdown([
                ["DevOps", "devops-mcp-server"],
                ["Prolog", "prolog-mcp-server"],
                ["AAIA", "aaia-mcp-server"],
                ["TypedPrompt", "typed-prompt-mcp-server"],
                ["Launcher", "launcher-server"],
                ["State Machine", "state-machine-server"],
                ["Wiki", "wiki-mcp-browser"],
                ["XPlus1", "xplus1-server"]
            ]), "SERVER_ID");
        
        this.setOutput(true, "Number");
        this.setColour(230);
        this.setTooltip("Get the default port for an MCP server");
        this.setHelpUrl("https://docs.alephscript.org/mcp/ports");
    }
};

/**
 * Find available port block
 */
export const findAvailablePortBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("🔍 Find available port from")
            .appendField(new (globalThis as any).Blockly.FieldNumber(3000, 1024, 65535), "START_PORT")
            .appendField("to")
            .appendField(new (globalThis as any).Blockly.FieldNumber(3100, 1024, 65535), "END_PORT");
        
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip("Find the first available port in a range");
        this.setHelpUrl("https://docs.alephscript.org/mcp/ports");
    }
};

/**
 * Port range block
 */
export const portRangeBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("ports from")
            .appendField(new (globalThis as any).Blockly.FieldNumber(3000, 1024, 65535), "START")
            .appendField("to")
            .appendField(new (globalThis as any).Blockly.FieldNumber(3100, 1024, 65535), "END");
        
        this.setOutput(true, "PortRange");
        this.setColour(200);
        this.setTooltip("A range of ports");
        this.setHelpUrl("https://docs.alephscript.org/mcp/ports");
    }
};

// Register blocks when Blockly is available
export function registerPortBlocks(): void {
    const Blockly = (globalThis as any).Blockly;
    if (!Blockly) return;
    
    Blockly.Blocks['mcp_check_port'] = checkPortBlock;
    Blockly.Blocks['mcp_check_port_details'] = checkPortDetailsBlock;
    Blockly.Blocks['mcp_port_number'] = portNumberBlock;
    Blockly.Blocks['mcp_server_default_port'] = serverDefaultPortBlock;
    Blockly.Blocks['mcp_find_available_port'] = findAvailablePortBlock;
    Blockly.Blocks['mcp_port_range'] = portRangeBlock;
}

export default {
    checkPortBlock,
    checkPortDetailsBlock,
    portNumberBlock,
    serverDefaultPortBlock,
    findAvailablePortBlock,
    portRangeBlock,
    registerPortBlocks
};
