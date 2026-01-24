/**
 * FIA Generators
 * JavaScript code generators for AAIA FIA blocks
 */

export function registerFiaGenerators(javascriptGenerator: any): void {
    
    javascriptGenerator.forBlock['aaia_list_fias'] = function(block: any, generator: any) {
        const session = generator.valueToCode(block, 'SESSION', generator.ORDER_ATOMIC) || '{}';
        const code = `await aaiaClient.listFias(${session}.sessionId)`;
        return [code, generator.ORDER_AWAIT];
    };

    javascriptGenerator.forBlock['aaia_get_fia'] = function(block: any, generator: any) {
        const session = generator.valueToCode(block, 'SESSION', generator.ORDER_ATOMIC) || '{}';
        const index = generator.valueToCode(block, 'INDEX', generator.ORDER_ATOMIC) || '0';
        const code = `(await aaiaClient.listFias(${session}.sessionId))[${index}]`;
        return [code, generator.ORDER_AWAIT];
    };

    javascriptGenerator.forBlock['aaia_set_fia_state'] = function(block: any, generator: any) {
        const session = generator.valueToCode(block, 'SESSION', generator.ORDER_ATOMIC) || '{}';
        const fiaIndex = generator.valueToCode(block, 'FIA_INDEX', generator.ORDER_ATOMIC) || '0';
        const state = block.getFieldValue('STATE');
        const code = `await aaiaClient.setFiaState(${session}.sessionId, ${fiaIndex}, '${state}');\n`;
        return code;
    };

    javascriptGenerator.forBlock['aaia_step_fia'] = function(block: any, generator: any) {
        const session = generator.valueToCode(block, 'SESSION', generator.ORDER_ATOMIC) || '{}';
        const fiaIndex = generator.valueToCode(block, 'FIA_INDEX', generator.ORDER_ATOMIC) || '0';
        const code = `await aaiaClient.stepFia(${session}.sessionId, ${fiaIndex})`;
        return [code, generator.ORDER_AWAIT];
    };

    javascriptGenerator.forBlock['aaia_play_all_fias'] = function(block: any, generator: any) {
        const session = generator.valueToCode(block, 'SESSION', generator.ORDER_ATOMIC) || '{}';
        const code = `await aaiaClient.playAllFias(${session}.sessionId);\n`;
        return code;
    };

    javascriptGenerator.forBlock['aaia_pause_all_fias'] = function(block: any, generator: any) {
        const session = generator.valueToCode(block, 'SESSION', generator.ORDER_ATOMIC) || '{}';
        const code = `await aaiaClient.pauseAllFias(${session}.sessionId);\n`;
        return code;
    };

    javascriptGenerator.forBlock['aaia_stop_all_fias'] = function(block: any, generator: any) {
        const session = generator.valueToCode(block, 'SESSION', generator.ORDER_ATOMIC) || '{}';
        const code = `await aaiaClient.stopAllFias(${session}.sessionId);\n`;
        return code;
    };

    javascriptGenerator.forBlock['aaia_fia_property'] = function(block: any, generator: any) {
        const fia = generator.valueToCode(block, 'FIA', generator.ORDER_MEMBER) || '{}';
        const property = block.getFieldValue('PROPERTY');
        const code = `${fia}.${property}`;
        return [code, generator.ORDER_MEMBER];
    };

    javascriptGenerator.forBlock['aaia_fia_index'] = function(block: any, generator: any) {
        const index = block.getFieldValue('INDEX');
        const code = `${index}`;
        return [code, generator.ORDER_ATOMIC];
    };

    javascriptGenerator.forBlock['aaia_for_each_fia'] = function(block: any, generator: any) {
        const session = generator.valueToCode(block, 'SESSION', generator.ORDER_ATOMIC) || '{}';
        const doCode = generator.statementToCode(block, 'DO');
        
        let code = `// For each FIA in session\n`;
        code += `const __fias = await aaiaClient.listFias(${session}.sessionId);\n`;
        code += `for (const __fia of __fias) {\n`;
        code += doCode;
        code += `}\n`;
        return code;
    };
}
