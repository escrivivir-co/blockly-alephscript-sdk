/**
 * Port Block Generators
 * Generates JavaScript code for port operations
 */

import { MCP_SERVER_CATALOG } from '../../catalog/server-catalog';

// Create port lookup
const DEFAULT_PORTS: Record<string, number> = {};
MCP_SERVER_CATALOG.forEach(s => DEFAULT_PORTS[s.id] = s.defaultPort);

export function registerPortGenerators(javascriptGenerator: any): void {
    
    javascriptGenerator.forBlock['mcp_check_port'] = function(block: any, generator: any) {
        const port = block.getFieldValue('PORT');
        return [`await mcpLauncher.checkPort(${port})`, generator.ORDER_AWAIT];
    };

    javascriptGenerator.forBlock['mcp_check_port_details'] = function(block: any, generator: any) {
        const portCode = generator.valueToCode(block, 'PORT', generator.ORDER_NONE);
        const includeDetails = block.getFieldValue('INCLUDE_DETAILS') === 'TRUE';
        
        return [`await mcpLauncher.checkPort(${portCode}, ${includeDetails})`, generator.ORDER_AWAIT];
    };

    javascriptGenerator.forBlock['mcp_port_number'] = function(block: any, generator: any) {
        const port = block.getFieldValue('PORT');
        return [String(port), generator.ORDER_ATOMIC];
    };

    javascriptGenerator.forBlock['mcp_server_default_port'] = function(block: any, generator: any) {
        const serverId = block.getFieldValue('SERVER_ID');
        const port = DEFAULT_PORTS[serverId] || 3000;
        return [String(port), generator.ORDER_ATOMIC];
    };

    javascriptGenerator.forBlock['mcp_find_available_port'] = function(block: any, generator: any) {
        const startPort = block.getFieldValue('START_PORT');
        const endPort = block.getFieldValue('END_PORT');
        
        return [`await mcpLauncher.findAvailablePort(${startPort}, ${endPort})`, generator.ORDER_AWAIT];
    };

    javascriptGenerator.forBlock['mcp_port_range'] = function(block: any, generator: any) {
        const start = block.getFieldValue('START');
        const end = block.getFieldValue('END');
        
        return [`{ start: ${start}, end: ${end} }`, generator.ORDER_ATOMIC];
    };
}

export default registerPortGenerators;
