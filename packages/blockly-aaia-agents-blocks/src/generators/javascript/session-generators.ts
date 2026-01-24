/**
 * Session Generators
 * JavaScript code generators for AAIA Session blocks
 */

export function registerSessionGenerators(javascriptGenerator: any): void {
    
    javascriptGenerator.forBlock['aaia_create_session'] = function(block: any, generator: any) {
        const appId = block.getFieldValue('APP_ID');
        const sessionName = generator.valueToCode(block, 'SESSION_NAME', generator.ORDER_ATOMIC) || "''";
        const code = `await aaiaClient.createSession('${appId}', ${sessionName})`;
        return [code, generator.ORDER_AWAIT];
    };

    javascriptGenerator.forBlock['aaia_destroy_session'] = function(block: any, generator: any) {
        const session = generator.valueToCode(block, 'SESSION', generator.ORDER_ATOMIC) || 'null';
        const code = `await aaiaClient.destroySession(${session}.sessionId);\n`;
        return code;
    };

    javascriptGenerator.forBlock['aaia_list_sessions'] = function(block: any, generator: any) {
        const code = `await aaiaClient.listSessions()`;
        return [code, generator.ORDER_AWAIT];
    };

    javascriptGenerator.forBlock['aaia_get_session'] = function(block: any, generator: any) {
        const sessionId = generator.valueToCode(block, 'SESSION_ID', generator.ORDER_ATOMIC) || "''";
        const code = `await aaiaClient.getSession(${sessionId})`;
        return [code, generator.ORDER_AWAIT];
    };

    javascriptGenerator.forBlock['aaia_session_id'] = function(block: any, generator: any) {
        const sessionId = block.getFieldValue('SESSION_ID');
        const code = `'${sessionId}'`;
        return [code, generator.ORDER_ATOMIC];
    };

    javascriptGenerator.forBlock['aaia_session_property'] = function(block: any, generator: any) {
        const session = generator.valueToCode(block, 'SESSION', generator.ORDER_MEMBER) || '{}';
        const property = block.getFieldValue('PROPERTY');
        const code = `${session}.${property}`;
        return [code, generator.ORDER_MEMBER];
    };

    javascriptGenerator.forBlock['aaia_with_session'] = function(block: any, generator: any) {
        const appId = generator.valueToCode(block, 'APP_ID', generator.ORDER_ATOMIC) || "''";
        const doCode = generator.statementToCode(block, 'DO');
        const autoDestroy = block.getFieldValue('AUTO_DESTROY') === 'TRUE';
        
        let code = `// With AAIA Session\n`;
        code += `const __session = await aaiaClient.createSession(${appId});\n`;
        code += `try {\n`;
        code += doCode;
        code += `} finally {\n`;
        if (autoDestroy) {
            code += `  await aaiaClient.destroySession(__session.sessionId);\n`;
        }
        code += `}\n`;
        return code;
    };
}
