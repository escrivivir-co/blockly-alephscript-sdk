/**
 * Launcher Block Generators
 * Generates JavaScript code for launcher operations
 */

import { MCP_SERVER_CATALOG } from '../../catalog/server-catalog';

// Default port mappings
const DEFAULT_PORTS: Record<string, number> = {};
MCP_SERVER_CATALOG.forEach(s => DEFAULT_PORTS[s.id] = s.defaultPort);

export function registerLauncherGenerators(javascriptGenerator: any): void {
    
    javascriptGenerator.forBlock['mcp_launch_server'] = function(block: any, generator: any) {
        const serverId = block.getFieldValue('SERVER_ID');
        const customPort = generator.valueToCode(block, 'CUSTOM_PORT', generator.ORDER_NONE);
        
        const config = customPort 
            ? `{ port: ${customPort} }`
            : 'undefined';
        
        return `await mcpLauncher.launchServer('${serverId}', ${config});\n`;
    };

    javascriptGenerator.forBlock['mcp_stop_server'] = function(block: any) {
        const serverId = block.getFieldValue('SERVER_ID');
        const graceful = block.getFieldValue('GRACEFUL') === 'TRUE';
        
        return `await mcpLauncher.stopServer('${serverId}', ${graceful});\n`;
    };

    javascriptGenerator.forBlock['mcp_restart_server'] = function(block: any) {
        const serverId = block.getFieldValue('SERVER_ID');
        const graceful = block.getFieldValue('GRACEFUL') === 'TRUE';
        
        return `await mcpLauncher.restartServer('${serverId}', ${graceful});\n`;
    };

    javascriptGenerator.forBlock['mcp_launch_all_servers'] = function(block: any) {
        const healthCheck = block.getFieldValue('HEALTH_CHECK') === 'TRUE';
        
        return `await mcpLauncher.launchAllServers(${healthCheck});\n`;
    };

    javascriptGenerator.forBlock['mcp_launch_server_with_config'] = function(block: any, generator: any) {
        const serverId = block.getFieldValue('SERVER_ID');
        const config = generator.valueToCode(block, 'CONFIG', generator.ORDER_NONE) || '{}';
        
        return `await mcpLauncher.launchServer('${serverId}', ${config});\n`;
    };
}

export default registerLauncherGenerators;
