/**
 * Event Generators
 * JavaScript code generators for AAIA Event blocks (Socket.IO subscriptions)
 */

export function registerEventGenerators(javascriptGenerator: any): void {
    
    javascriptGenerator.forBlock['aaia_on_fia_step'] = function(block: any, generator: any) {
        const session = generator.valueToCode(block, 'SESSION', generator.ORDER_ATOMIC) || '{}';
        const doCode = generator.statementToCode(block, 'DO');
        
        let code = `// Subscribe to FIA step events\n`;
        code += `aaiaClient.on('FIA_STEP', ${session}.sessionId, async (stepResult) => {\n`;
        code += doCode;
        code += `});\n`;
        return code;
    };

    javascriptGenerator.forBlock['aaia_on_fia_state_changed'] = function(block: any, generator: any) {
        const session = generator.valueToCode(block, 'SESSION', generator.ORDER_ATOMIC) || '{}';
        const doCode = generator.statementToCode(block, 'DO');
        
        let code = `// Subscribe to FIA state change events\n`;
        code += `aaiaClient.on('FIA_STATE_CHANGED', ${session}.sessionId, async (stateChange) => {\n`;
        code += doCode;
        code += `});\n`;
        return code;
    };

    javascriptGenerator.forBlock['aaia_on_percepto'] = function(block: any, generator: any) {
        const session = generator.valueToCode(block, 'SESSION', generator.ORDER_ATOMIC) || '{}';
        const doCode = generator.statementToCode(block, 'DO');
        
        let code = `// Subscribe to percepto events\n`;
        code += `aaiaClient.on('PERCEPTO_RECEIVED', ${session}.sessionId, async (percepto) => {\n`;
        code += doCode;
        code += `});\n`;
        return code;
    };

    javascriptGenerator.forBlock['aaia_on_eferencia'] = function(block: any, generator: any) {
        const session = generator.valueToCode(block, 'SESSION', generator.ORDER_ATOMIC) || '{}';
        const doCode = generator.statementToCode(block, 'DO');
        
        let code = `// Subscribe to eferencia events\n`;
        code += `aaiaClient.on('EFERENCIA_GENERATED', ${session}.sessionId, async (eferencia) => {\n`;
        code += doCode;
        code += `});\n`;
        return code;
    };

    javascriptGenerator.forBlock['aaia_on_mundo_updated'] = function(block: any, generator: any) {
        const session = generator.valueToCode(block, 'SESSION', generator.ORDER_ATOMIC) || '{}';
        const doCode = generator.statementToCode(block, 'DO');
        
        let code = `// Subscribe to mundo update events\n`;
        code += `aaiaClient.on('MUNDO_UPDATED', ${session}.sessionId, async (mundo) => {\n`;
        code += doCode;
        code += `});\n`;
        return code;
    };

    javascriptGenerator.forBlock['aaia_on_session_event'] = function(block: any, generator: any) {
        const session = generator.valueToCode(block, 'SESSION', generator.ORDER_ATOMIC) || '{}';
        const eventType = block.getFieldValue('EVENT_TYPE');
        const doCode = generator.statementToCode(block, 'DO');
        
        let code = `// Subscribe to session ${eventType} events\n`;
        code += `aaiaClient.on('${eventType}', ${session}.sessionId, async (data) => {\n`;
        code += doCode;
        code += `});\n`;
        return code;
    };

    javascriptGenerator.forBlock['aaia_emit_event'] = function(block: any, generator: any) {
        const session = generator.valueToCode(block, 'SESSION', generator.ORDER_ATOMIC) || '{}';
        const eventType = generator.valueToCode(block, 'EVENT_TYPE', generator.ORDER_ATOMIC) || "''";
        const data = generator.valueToCode(block, 'DATA', generator.ORDER_ATOMIC) || '{}';
        
        const code = `aaiaClient.emit(${eventType}, ${session}.sessionId, ${data});\n`;
        return code;
    };

    javascriptGenerator.forBlock['aaia_unsubscribe'] = function(block: any, generator: any) {
        const session = generator.valueToCode(block, 'SESSION', generator.ORDER_ATOMIC) || '{}';
        const eventType = block.getFieldValue('EVENT_TYPE');
        
        const code = `aaiaClient.off('${eventType}', ${session}.sessionId);\n`;
        return code;
    };

    javascriptGenerator.forBlock['aaia_unsubscribe_all'] = function(block: any, generator: any) {
        const session = generator.valueToCode(block, 'SESSION', generator.ORDER_ATOMIC) || '{}';
        
        const code = `aaiaClient.offAll(${session}.sessionId);\n`;
        return code;
    };

    javascriptGenerator.forBlock['aaia_event_data'] = function(block: any, generator: any) {
        const property = block.getFieldValue('PROPERTY');
        // Access event data from the callback context
        const code = `__eventData.${property}`;
        return [code, generator.ORDER_MEMBER];
    };
}
