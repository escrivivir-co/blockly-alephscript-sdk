/**
 * Mundo Generators
 * JavaScript code generators for AAIA Mundo blocks
 */

export function registerMundoGenerators(javascriptGenerator: any): void {
    
    javascriptGenerator.forBlock['aaia_query_mundo'] = function(block: any, generator: any) {
        const session = generator.valueToCode(block, 'SESSION', generator.ORDER_ATOMIC) || '{}';
        const code = `await aaiaClient.queryMundo(${session}.sessionId)`;
        return [code, generator.ORDER_AWAIT];
    };

    javascriptGenerator.forBlock['aaia_send_percepto'] = function(block: any, generator: any) {
        const session = generator.valueToCode(block, 'SESSION', generator.ORDER_ATOMIC) || '{}';
        const tipo = block.getFieldValue('TIPO');
        const payload = generator.valueToCode(block, 'PAYLOAD', generator.ORDER_ATOMIC) || '{}';
        const fuente = generator.valueToCode(block, 'FUENTE', generator.ORDER_ATOMIC) || "'blockly'";
        
        const code = `await aaiaClient.sendPercepto(${session}.sessionId, '${tipo}', ${payload}, ${fuente});\n`;
        return code;
    };

    javascriptGenerator.forBlock['aaia_percepto_type'] = function(block: any, generator: any) {
        const tipo = block.getFieldValue('TIPO');
        const code = `'${tipo}'`;
        return [code, generator.ORDER_ATOMIC];
    };

    javascriptGenerator.forBlock['aaia_create_payload'] = function(block: any, generator: any) {
        const key1 = generator.valueToCode(block, 'KEY1', generator.ORDER_ATOMIC) || "''";
        const value1 = generator.valueToCode(block, 'VALUE1', generator.ORDER_ATOMIC) || 'null';
        const key2 = generator.valueToCode(block, 'KEY2', generator.ORDER_ATOMIC) || "''";
        const value2 = generator.valueToCode(block, 'VALUE2', generator.ORDER_ATOMIC) || 'null';
        
        const code = `{ [${key1}]: ${value1}, [${key2}]: ${value2} }`;
        return [code, generator.ORDER_ATOMIC];
    };

    javascriptGenerator.forBlock['aaia_mundo_property'] = function(block: any, generator: any) {
        const mundo = generator.valueToCode(block, 'MUNDO', generator.ORDER_MEMBER) || '{}';
        const property = block.getFieldValue('PROPERTY');
        const code = `${mundo}.${property}`;
        return [code, generator.ORDER_MEMBER];
    };

    javascriptGenerator.forBlock['aaia_get_entity'] = function(block: any, generator: any) {
        const mundo = generator.valueToCode(block, 'MUNDO', generator.ORDER_ATOMIC) || '{}';
        const entityId = generator.valueToCode(block, 'ENTITY_ID', generator.ORDER_ATOMIC) || "''";
        const code = `${mundo}.entidades.find(e => e.id === ${entityId})`;
        return [code, generator.ORDER_FUNCTION_CALL];
    };

    javascriptGenerator.forBlock['aaia_list_entities'] = function(block: any, generator: any) {
        const mundo = generator.valueToCode(block, 'MUNDO', generator.ORDER_MEMBER) || '{}';
        const code = `${mundo}.entidades`;
        return [code, generator.ORDER_MEMBER];
    };

    javascriptGenerator.forBlock['aaia_check_context'] = function(block: any, generator: any) {
        const mundo = generator.valueToCode(block, 'MUNDO', generator.ORDER_ATOMIC) || '{}';
        const key = generator.valueToCode(block, 'KEY', generator.ORDER_ATOMIC) || "''";
        const code = `(${key} in ${mundo}.contexto)`;
        return [code, generator.ORDER_RELATIONAL];
    };

    javascriptGenerator.forBlock['aaia_get_context_value'] = function(block: any, generator: any) {
        const mundo = generator.valueToCode(block, 'MUNDO', generator.ORDER_ATOMIC) || '{}';
        const key = generator.valueToCode(block, 'KEY', generator.ORDER_ATOMIC) || "''";
        const code = `${mundo}.contexto[${key}]`;
        return [code, generator.ORDER_MEMBER];
    };
}
