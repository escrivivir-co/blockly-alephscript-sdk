/**
 * Scene Block Generators
 * Generates JavaScript code for scene orchestration
 */

export function registerSceneGenerators(javascriptGenerator: any): void {
    
    javascriptGenerator.forBlock['mcp_scene'] = function(block: any, generator: any) {
        const sceneName = block.getFieldValue('SCENE_NAME');
        const onError = block.getFieldValue('ON_ERROR');
        const steps = generator.statementToCode(block, 'STEPS');
        
        return `// Scene: ${sceneName}
const scene_${sceneName.replace(/\s+/g, '_')} = {
  name: '${sceneName}',
  onError: '${onError}',
  execute: async () => {
    try {
${generator.prefixLines(steps, '      ')}
    } catch (error) {
      ${onError === 'stop' ? 'throw error;' : 
        onError === 'continue' ? 'console.error("Scene error:", error);' :
        'await mcpLauncher.rollback(); throw error;'}
    }
  }
};
await scene_${sceneName.replace(/\s+/g, '_')}.execute();
`;
    };

    javascriptGenerator.forBlock['mcp_scene_step'] = function(block: any, generator: any) {
        const stepName = block.getFieldValue('STEP_NAME');
        const actions = generator.statementToCode(block, 'ACTIONS');
        
        return `// Step: ${stepName}
console.log('▶ ${stepName}');
${actions}`;
    };

    javascriptGenerator.forBlock['mcp_parallel'] = function(block: any, generator: any) {
        const actions = generator.statementToCode(block, 'ACTIONS');
        // Convert sequential statements to Promise.all array
        const lines = actions.trim().split('\n').filter((l: string) => l.trim());
        const promises = lines.map((line: string) => {
            if (line.startsWith('await ')) {
                return line.replace('await ', '').replace(';', '');
            }
            return `(async () => { ${line} })()`;
        });
        
        return `await Promise.all([
  ${promises.join(',\n  ')}
]);\n`;
    };

    javascriptGenerator.forBlock['mcp_sequential'] = function(block: any, generator: any) {
        const actions = generator.statementToCode(block, 'ACTIONS');
        return actions;
    };

    javascriptGenerator.forBlock['mcp_scene_condition'] = function(block: any, generator: any) {
        const condition = generator.valueToCode(block, 'CONDITION', generator.ORDER_NONE) || 'false';
        const thenBranch = generator.statementToCode(block, 'THEN');
        const elseBranch = generator.statementToCode(block, 'ELSE');
        
        let code = `if (${condition}) {\n${thenBranch}}`;
        if (elseBranch.trim()) {
            code += ` else {\n${elseBranch}}`;
        }
        return code + '\n';
    };

    javascriptGenerator.forBlock['mcp_delay'] = function(block: any) {
        const duration = block.getFieldValue('DURATION');
        return `await new Promise(resolve => setTimeout(resolve, ${duration}));\n`;
    };

    javascriptGenerator.forBlock['mcp_log'] = function(block: any, generator: any) {
        const level = block.getFieldValue('LEVEL');
        const message = generator.valueToCode(block, 'MESSAGE', generator.ORDER_NONE) || '""';
        
        return `console.${level}(${message});\n`;
    };

    javascriptGenerator.forBlock['mcp_retry'] = function(block: any, generator: any) {
        const maxRetries = block.getFieldValue('MAX_RETRIES');
        const action = generator.statementToCode(block, 'ACTION');
        const delay = generator.valueToCode(block, 'DELAY', generator.ORDER_NONE) || '1000';
        
        return `for (let __retry = 0; __retry < ${maxRetries}; __retry++) {
  try {
${generator.prefixLines(action, '    ')}
    break; // Success, exit retry loop
  } catch (error) {
    if (__retry === ${maxRetries} - 1) throw error;
    console.warn(\`Retry \${__retry + 1}/${maxRetries} failed, waiting ${delay}ms...\`);
    await new Promise(resolve => setTimeout(resolve, ${delay}));
  }
}\n`;
    };
}

export default registerSceneGenerators;
