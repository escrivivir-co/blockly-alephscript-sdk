/**
 * MCP Server Block
 * Blocks representing individual MCP servers
 */

import { MCP_SERVER_CATALOG, getServerById } from '../catalog/server-catalog';

/**
 * Generic server reference block
 */
export const serverBlock = {
    init: function(this: any) {
        const options = MCP_SERVER_CATALOG.map(s => [s.name, s.id]);
        
        this.appendDummyInput()
            .appendField("📦 Server")
            .appendField(new (globalThis as any).Blockly.FieldDropdown(options), "SERVER_ID");
        
        this.setOutput(true, "MCPServer");
        this.setColour(210);
        this.setTooltip("Reference to an MCP server");
        this.setHelpUrl("https://docs.alephscript.org/mcp/servers");
    }
};

/**
 * DevOps server block (specialized)
 */
export const devopsServerBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("🔧 DevOps Server")
            .appendField("port:")
            .appendField(new (globalThis as any).Blockly.FieldNumber(3003, 1024, 65535), "PORT");
        
        this.setOutput(true, "MCPServer");
        this.setColour(120);
        this.setTooltip("DevOps MCP Server - Project automation");
        this.setHelpUrl("https://docs.alephscript.org/mcp/devops");
    }
};

/**
 * Prolog server block (specialized)
 */
export const prologServerBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("🧠 Prolog Server")
            .appendField("port:")
            .appendField(new (globalThis as any).Blockly.FieldNumber(3006, 1024, 65535), "PORT");
        
        this.setOutput(true, "MCPServer");
        this.setColour(230);
        this.setTooltip("Prolog MCP Server - Knowledge base queries");
        this.setHelpUrl("https://docs.alephscript.org/mcp/prolog");
    }
};

/**
 * AAIA server block (specialized)
 */
export const aaiaServerBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("🤖 AAIA Server")
            .appendField("port:")
            .appendField(new (globalThis as any).Blockly.FieldNumber(3007, 1024, 65535), "PORT");
        
        this.setOutput(true, "MCPServer");
        this.setColour(290);
        this.setTooltip("AAIA MCP Server - FIAs and Mundo management");
        this.setHelpUrl("https://docs.alephscript.org/mcp/aaia");
    }
};

/**
 * TypedPrompt server block (specialized)
 */
export const typedPromptServerBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("📝 TypedPrompt Server")
            .appendField("port:")
            .appendField(new (globalThis as any).Blockly.FieldNumber(3020, 1024, 65535), "PORT");
        
        this.setOutput(true, "MCPServer");
        this.setColour(30);
        this.setTooltip("TypedPrompt MCP Server - Schema validation");
        this.setHelpUrl("https://docs.alephscript.org/mcp/typed-prompt");
    }
};

/**
 * Server ID text block
 */
export const serverIdBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("Server ID:")
            .appendField(new (globalThis as any).Blockly.FieldTextInput("devops-mcp-server"), "SERVER_ID");
        
        this.setOutput(true, "String");
        this.setColour(160);
        this.setTooltip("Custom server ID string");
        this.setHelpUrl("https://docs.alephscript.org/mcp/servers");
    }
};

/**
 * Server list block (returns array of server IDs)
 */
export const serverListBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("📦 Server List");
        
        this.appendStatementInput("SERVERS")
            .setCheck("MCPServer");
        
        this.setOutput(true, "Array");
        this.setColour(260);
        this.setTooltip("List of MCP servers to operate on");
        this.setHelpUrl("https://docs.alephscript.org/mcp/servers");
    }
};

// Register blocks when Blockly is available
export function registerServerBlocks(): void {
    const Blockly = (globalThis as any).Blockly;
    if (!Blockly) return;
    
    Blockly.Blocks['mcp_server'] = serverBlock;
    Blockly.Blocks['mcp_server_devops'] = devopsServerBlock;
    Blockly.Blocks['mcp_server_prolog'] = prologServerBlock;
    Blockly.Blocks['mcp_server_aaia'] = aaiaServerBlock;
    Blockly.Blocks['mcp_server_typed_prompt'] = typedPromptServerBlock;
    Blockly.Blocks['mcp_server_id'] = serverIdBlock;
    Blockly.Blocks['mcp_server_list'] = serverListBlock;
}

export default {
    serverBlock,
    devopsServerBlock,
    prologServerBlock,
    aaiaServerBlock,
    typedPromptServerBlock,
    serverIdBlock,
    serverListBlock,
    registerServerBlocks
};
