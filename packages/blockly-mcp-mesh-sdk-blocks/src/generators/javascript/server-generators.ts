/**
 * Server Block Generators
 * Generates JavaScript code for server references
 */

import { MCP_SERVER_CATALOG } from '../../catalog/server-catalog';

export function registerServerGenerators(javascriptGenerator: any): void {
    
    javascriptGenerator.forBlock['mcp_server'] = function(block: any, generator: any) {
        const serverId = block.getFieldValue('SERVER_ID');
        return [`'${serverId}'`, generator.ORDER_ATOMIC];
    };

    javascriptGenerator.forBlock['mcp_server_devops'] = function(block: any, generator: any) {
        const port = block.getFieldValue('PORT');
        return [`{ id: 'devops-mcp-server', port: ${port} }`, generator.ORDER_ATOMIC];
    };

    javascriptGenerator.forBlock['mcp_server_prolog'] = function(block: any, generator: any) {
        const port = block.getFieldValue('PORT');
        return [`{ id: 'prolog-mcp-server', port: ${port} }`, generator.ORDER_ATOMIC];
    };

    javascriptGenerator.forBlock['mcp_server_aaia'] = function(block: any, generator: any) {
        const port = block.getFieldValue('PORT');
        return [`{ id: 'aaia-mcp-server', port: ${port} }`, generator.ORDER_ATOMIC];
    };

    javascriptGenerator.forBlock['mcp_server_typed_prompt'] = function(block: any, generator: any) {
        const port = block.getFieldValue('PORT');
        return [`{ id: 'typed-prompt-mcp-server', port: ${port} }`, generator.ORDER_ATOMIC];
    };

    javascriptGenerator.forBlock['mcp_server_id'] = function(block: any, generator: any) {
        const serverId = block.getFieldValue('SERVER_ID');
        return [`'${serverId}'`, generator.ORDER_ATOMIC];
    };

    javascriptGenerator.forBlock['mcp_server_list'] = function(block: any, generator: any) {
        const servers = generator.statementToCode(block, 'SERVERS');
        // Parse the servers from the statement
        const serverList = servers.trim().split('\n').filter((s: string) => s.trim());
        return [`[${serverList.join(', ')}]`, generator.ORDER_ATOMIC];
    };
}

export default registerServerGenerators;
