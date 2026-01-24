/**
 * Health Block Generators
 * Generates JavaScript code for health check operations
 */

export function registerHealthGenerators(javascriptGenerator: any): void {
    
    javascriptGenerator.forBlock['mcp_health_check'] = function(block: any, generator: any) {
        const serverId = block.getFieldValue('SERVER_ID');
        return [`await mcpLauncher.healthCheck('${serverId}')`, generator.ORDER_AWAIT];
    };

    javascriptGenerator.forBlock['mcp_health_check_all'] = function(block: any, generator: any) {
        return [`await mcpLauncher.healthCheckAll()`, generator.ORDER_AWAIT];
    };

    javascriptGenerator.forBlock['mcp_get_status'] = function(block: any, generator: any) {
        const mode = block.getFieldValue('MODE');
        const serverIdCode = generator.valueToCode(block, 'SERVER_ID', generator.ORDER_NONE);
        
        if (mode === 'all') {
            return [`await mcpLauncher.getStatus()`, generator.ORDER_AWAIT];
        } else {
            return [`await mcpLauncher.getStatus(${serverIdCode})`, generator.ORDER_AWAIT];
        }
    };

    javascriptGenerator.forBlock['mcp_status_property'] = function(block: any, generator: any) {
        const status = generator.valueToCode(block, 'STATUS', generator.ORDER_MEMBER);
        const property = block.getFieldValue('PROPERTY');
        
        return [`${status}.${property}`, generator.ORDER_MEMBER];
    };

    javascriptGenerator.forBlock['mcp_wait_ready'] = function(block: any, generator: any) {
        const serverId = block.getFieldValue('SERVER_ID');
        const timeout = generator.valueToCode(block, 'TIMEOUT', generator.ORDER_NONE) || '30000';
        
        return `await mcpLauncher.waitForReady('${serverId}', ${timeout});\n`;
    };

    javascriptGenerator.forBlock['mcp_is_running'] = function(block: any, generator: any) {
        const serverId = block.getFieldValue('SERVER_ID');
        return [`await mcpLauncher.isRunning('${serverId}')`, generator.ORDER_AWAIT];
    };
}

export default registerHealthGenerators;
