/**
 * Config Block Generators
 * Generates JavaScript code for configuration operations
 */

export function registerConfigGenerators(javascriptGenerator: any): void {
    
    javascriptGenerator.forBlock['mcp_server_config'] = function(block: any, generator: any) {
        const portCode = generator.valueToCode(block, 'PORT', generator.ORDER_NONE);
        const argsCode = generator.valueToCode(block, 'ARGS', generator.ORDER_NONE) || '[]';
        const autoRestart = block.getFieldValue('AUTO_RESTART') === 'TRUE';
        
        const config: Record<string, any> = {};
        if (portCode) config.port = `__PORT__`;
        config.args = `__ARGS__`;
        config.autoRestart = autoRestart;
        
        let configStr = JSON.stringify(config);
        if (portCode) configStr = configStr.replace('"__PORT__"', portCode);
        configStr = configStr.replace('"__ARGS__"', argsCode);
        
        return [configStr, generator.ORDER_ATOMIC];
    };

    javascriptGenerator.forBlock['mcp_generate_vscode_config'] = function(block: any, generator: any) {
        const includeDesc = block.getFieldValue('INCLUDE_DESC') === 'TRUE';
        const outputPath = generator.valueToCode(block, 'OUTPUT_PATH', generator.ORDER_NONE) || '".vscode/mcp.json"';
        
        return `await mcpLauncher.generateVSCodeConfig(${includeDesc}, ${outputPath});\n`;
    };

    javascriptGenerator.forBlock['mcp_env_var'] = function(block: any, generator: any) {
        const key = block.getFieldValue('KEY');
        const value = block.getFieldValue('VALUE');
        
        return [`{ key: '${key}', value: '${value}' }`, generator.ORDER_ATOMIC];
    };

    javascriptGenerator.forBlock['mcp_env_map'] = function(block: any, generator: any) {
        const varsCode = generator.statementToCode(block, 'VARS');
        // Parse env vars into object
        const lines = varsCode.trim().split('\n').filter((l: string) => l.trim());
        
        return [`Object.fromEntries([${lines.join(', ')}].map(e => [e.key, e.value]))`, generator.ORDER_ATOMIC];
    };

    javascriptGenerator.forBlock['mcp_launcher_url'] = function(block: any, generator: any) {
        const url = block.getFieldValue('URL');
        const port = block.getFieldValue('PORT');
        
        return [`{ url: '${url}', port: ${port} }`, generator.ORDER_ATOMIC];
    };

    javascriptGenerator.forBlock['mcp_health_check_interval'] = function(block: any, generator: any) {
        const interval = block.getFieldValue('INTERVAL');
        return [String(interval), generator.ORDER_ATOMIC];
    };

    javascriptGenerator.forBlock['mcp_command_args'] = function(block: any, generator: any) {
        const argsStr = block.getFieldValue('ARGS');
        const args = argsStr.split(' ').filter((a: string) => a.trim());
        
        return [JSON.stringify(args), generator.ORDER_ATOMIC];
    };
}

export default registerConfigGenerators;
