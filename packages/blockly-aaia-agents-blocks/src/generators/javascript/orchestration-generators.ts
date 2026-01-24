/**
 * Orchestration Generators
 * JavaScript code generators for AAIA Orchestration/Scene blocks
 */

export function registerOrchestrationGenerators(javascriptGenerator: any): void {
    
    javascriptGenerator.forBlock['aaia_agent_scenario'] = function(block: any, generator: any) {
        const name = block.getFieldValue('SCENARIO_NAME') || 'Scenario';
        const setupCode = generator.statementToCode(block, 'SETUP');
        const runCode = generator.statementToCode(block, 'RUN');
        const teardownCode = generator.statementToCode(block, 'TEARDOWN');
        
        let code = `// AAIA Scenario: ${name}\n`;
        code += `async function runScenario_${name.replace(/[^a-zA-Z0-9]/g, '_')}() {\n`;
        code += `  console.log('Starting scenario: ${name}');\n`;
        code += `\n  // Setup\n`;
        code += setupCode;
        code += `\n  // Run\n`;
        code += `  try {\n`;
        code += runCode;
        code += `  } finally {\n`;
        code += `    // Teardown\n`;
        code += teardownCode;
        code += `  }\n`;
        code += `}\n`;
        code += `await runScenario_${name.replace(/[^a-zA-Z0-9]/g, '_')}();\n`;
        return code;
    };

    javascriptGenerator.forBlock['aaia_cognitive_cycle'] = function(block: any, generator: any) {
        const iterations = block.getFieldValue('ITERATIONS') || '10';
        const delay = block.getFieldValue('DELAY') || '100';
        const session = generator.valueToCode(block, 'SESSION', generator.ORDER_ATOMIC) || '{}';
        const perCycleCode = generator.statementToCode(block, 'PER_CYCLE');
        
        let code = `// Run cognitive cycles\n`;
        code += `for (let __cycle = 0; __cycle < ${iterations}; __cycle++) {\n`;
        code += `  const __fias = await aaiaClient.listFias(${session}.sessionId);\n`;
        code += `  for (let __i = 0; __i < __fias.length; __i++) {\n`;
        code += `    await aaiaClient.stepFia(${session}.sessionId, __i);\n`;
        code += `  }\n`;
        code += perCycleCode;
        code += `  await new Promise(r => setTimeout(r, ${delay}));\n`;
        code += `}\n`;
        return code;
    };

    javascriptGenerator.forBlock['aaia_parallel_agents'] = function(block: any, generator: any) {
        const sessions = generator.valueToCode(block, 'SESSIONS', generator.ORDER_ATOMIC) || '[]';
        const perAgentCode = generator.statementToCode(block, 'PER_AGENT');
        
        let code = `// Run agents in parallel\n`;
        code += `await Promise.all(${sessions}.map(async (__session) => {\n`;
        code += perAgentCode;
        code += `}));\n`;
        return code;
    };

    javascriptGenerator.forBlock['aaia_wait_for_condition'] = function(block: any, generator: any) {
        const session = generator.valueToCode(block, 'SESSION', generator.ORDER_ATOMIC) || '{}';
        const condition = generator.valueToCode(block, 'CONDITION', generator.ORDER_ATOMIC) || 'true';
        const timeoutMs = generator.valueToCode(block, 'TIMEOUT_MS', generator.ORDER_ATOMIC) || '5000';
        
        let code = `// Wait for condition\n`;
        code += `await aaiaClient.waitForCondition(${session}.sessionId, () => ${condition}, ${timeoutMs});\n`;
        return code;
    };

    javascriptGenerator.forBlock['aaia_delay'] = function(block: any, generator: any) {
        const ms = generator.valueToCode(block, 'MS', generator.ORDER_ATOMIC) || '1000';
        const code = `await new Promise(r => setTimeout(r, ${ms}));\n`;
        return code;
    };

    javascriptGenerator.forBlock['aaia_log'] = function(block: any, generator: any) {
        const level = block.getFieldValue('LEVEL');
        const message = generator.valueToCode(block, 'MESSAGE', generator.ORDER_ATOMIC) || "''";
        const code = `console.${level}('[AAIA]', ${message});\n`;
        return code;
    };

    javascriptGenerator.forBlock['aaia_assert'] = function(block: any, generator: any) {
        const condition = generator.valueToCode(block, 'CONDITION', generator.ORDER_ATOMIC) || 'true';
        const message = generator.valueToCode(block, 'MESSAGE', generator.ORDER_ATOMIC) || "'Assertion failed'";
        
        let code = `if (!(${condition})) {\n`;
        code += `  throw new Error(${message});\n`;
        code += `}\n`;
        return code;
    };

    javascriptGenerator.forBlock['aaia_try_catch'] = function(block: any, generator: any) {
        const tryCode = generator.statementToCode(block, 'TRY');
        const catchCode = generator.statementToCode(block, 'CATCH');
        
        let code = `try {\n`;
        code += tryCode;
        code += `} catch (__error) {\n`;
        code += `  console.error('[AAIA] Error:', __error.message);\n`;
        code += catchCode;
        code += `}\n`;
        return code;
    };

    javascriptGenerator.forBlock['aaia_repeat_until'] = function(block: any, generator: any) {
        const condition = generator.valueToCode(block, 'CONDITION', generator.ORDER_ATOMIC) || 'false';
        const maxIterations = generator.valueToCode(block, 'MAX_ITERATIONS', generator.ORDER_ATOMIC) || '100';
        const doCode = generator.statementToCode(block, 'DO');
        
        let code = `// Repeat until condition\n`;
        code += `let __iterations = 0;\n`;
        code += `while (!(${condition}) && __iterations < ${maxIterations}) {\n`;
        code += doCode;
        code += `  __iterations++;\n`;
        code += `}\n`;
        return code;
    };

    javascriptGenerator.forBlock['aaia_collect_results'] = function(block: any, generator: any) {
        const session = generator.valueToCode(block, 'SESSION', generator.ORDER_ATOMIC) || '{}';
        const duration = generator.valueToCode(block, 'DURATION_MS', generator.ORDER_ATOMIC) || '5000';
        
        const code = `await aaiaClient.collectResults(${session}.sessionId, ${duration})`;
        return [code, generator.ORDER_AWAIT];
    };
}
