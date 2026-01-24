/**
 * AAIA Mundo Blocks
 * Blocks for querying and manipulating the AAIA Mundo (world state)
 */

// Block: Query Mundo
export const queryMundoBlock = {
    init: function(this: any) {
        this.appendValueInput("SESSION")
            .setCheck("AAIASession")
            .appendField("🌍 Query Mundo in");
        
        this.setOutput(true, "MundoState");
        this.setColour(120);
        this.setTooltip("Get the current state of the Mundo (world)");
        this.setHelpUrl("https://docs.alephscript.org/aaia/mundo");
    }
};

// Block: Send Percepto
export const sendPerceptoBlock = {
    init: function(this: any) {
        this.appendValueInput("SESSION")
            .setCheck("AAIASession")
            .appendField("📡 Send Percepto to");
        
        this.appendDummyInput()
            .appendField("type")
            .appendField(new (globalThis as any).Blockly.FieldDropdown([
                ["🔍 sensor", "sensor"],
                ["⚡ evento", "evento"],
                ["🎮 comando", "comando"]
            ]), "TIPO");
        
        this.appendValueInput("PAYLOAD")
            .setCheck("Object")
            .appendField("payload");
        
        this.appendValueInput("FUENTE")
            .setCheck("String")
            .appendField("source");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(120);
        this.setTooltip("Send a percepto (stimulus) to the Mundo for FIAs to process");
        this.setHelpUrl("https://docs.alephscript.org/aaia/mundo");
    }
};

// Block: Percepto Type
export const perceptoTypeBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("Percepto type:")
            .appendField(new (globalThis as any).Blockly.FieldDropdown([
                ["🔍 sensor", "sensor"],
                ["⚡ evento", "evento"],
                ["🎮 comando", "comando"]
            ]), "TIPO");
        
        this.setOutput(true, "String");
        this.setColour(120);
        this.setTooltip("Type of percepto to send");
        this.setHelpUrl("https://docs.alephscript.org/aaia/mundo");
    }
};

// Block: Create Payload
export const createPayloadBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("📦 Create Payload");
        
        this.appendValueInput("KEY1")
            .setCheck("String")
            .appendField("key");
        this.appendValueInput("VALUE1")
            .setCheck(null)
            .appendField("value");
        
        this.appendValueInput("KEY2")
            .setCheck("String")
            .appendField("key");
        this.appendValueInput("VALUE2")
            .setCheck(null)
            .appendField("value");
        
        this.setOutput(true, "Object");
        this.setColour(120);
        this.setTooltip("Create a payload object for a percepto");
        this.setHelpUrl("https://docs.alephscript.org/aaia/mundo");
    }
};

// Block: Mundo Property
export const mundoPropertyBlock = {
    init: function(this: any) {
        this.appendValueInput("MUNDO")
            .setCheck("MundoState")
            .appendField("get");
        
        this.appendDummyInput()
            .appendField(new (globalThis as any).Blockly.FieldDropdown([
                ["tick count", "tick"],
                ["entities", "entidades"],
                ["relations", "relaciones"],
                ["context", "contexto"],
                ["history", "historia"]
            ]), "PROPERTY");
        
        this.setOutput(true, null);
        this.setColour(120);
        this.setTooltip("Get a property from the Mundo state");
        this.setHelpUrl("https://docs.alephscript.org/aaia/mundo");
    }
};

// Block: Get Entity
export const getEntityBlock = {
    init: function(this: any) {
        this.appendValueInput("MUNDO")
            .setCheck("MundoState")
            .appendField("🔍 Get Entity in");
        
        this.appendValueInput("ENTITY_ID")
            .setCheck("String")
            .appendField("with ID");
        
        this.setOutput(true, "Entity");
        this.setColour(120);
        this.setTooltip("Get an entity from the Mundo by ID");
        this.setHelpUrl("https://docs.alephscript.org/aaia/mundo");
    }
};

// Block: List Entities
export const listEntitiesBlock = {
    init: function(this: any) {
        this.appendValueInput("MUNDO")
            .setCheck("MundoState")
            .appendField("📋 List Entities in");
        
        this.setOutput(true, "Array");
        this.setColour(120);
        this.setTooltip("Get all entities in the Mundo");
        this.setHelpUrl("https://docs.alephscript.org/aaia/mundo");
    }
};

// Block: Check Context
export const checkContextBlock = {
    init: function(this: any) {
        this.appendValueInput("MUNDO")
            .setCheck("MundoState")
            .appendField("❓ Context has");
        
        this.appendValueInput("KEY")
            .setCheck("String")
            .appendField("key");
        
        this.setOutput(true, "Boolean");
        this.setColour(120);
        this.setTooltip("Check if a context key exists in the Mundo");
        this.setHelpUrl("https://docs.alephscript.org/aaia/mundo");
    }
};

// Block: Get Context Value
export const getContextValueBlock = {
    init: function(this: any) {
        this.appendValueInput("MUNDO")
            .setCheck("MundoState")
            .appendField("📖 Get Context");
        
        this.appendValueInput("KEY")
            .setCheck("String")
            .appendField("key");
        
        this.setOutput(true, null);
        this.setColour(120);
        this.setTooltip("Get a value from the Mundo context");
        this.setHelpUrl("https://docs.alephscript.org/aaia/mundo");
    }
};

// Register blocks
export function registerMundoBlocks(): void {
    const Blockly = (globalThis as any).Blockly;
    if (!Blockly?.Blocks) return;
    
    Blockly.Blocks['aaia_query_mundo'] = queryMundoBlock;
    Blockly.Blocks['aaia_send_percepto'] = sendPerceptoBlock;
    Blockly.Blocks['aaia_percepto_type'] = perceptoTypeBlock;
    Blockly.Blocks['aaia_create_payload'] = createPayloadBlock;
    Blockly.Blocks['aaia_mundo_property'] = mundoPropertyBlock;
    Blockly.Blocks['aaia_get_entity'] = getEntityBlock;
    Blockly.Blocks['aaia_list_entities'] = listEntitiesBlock;
    Blockly.Blocks['aaia_check_context'] = checkContextBlock;
    Blockly.Blocks['aaia_get_context_value'] = getContextValueBlock;
}

export default {
    queryMundoBlock,
    sendPerceptoBlock,
    perceptoTypeBlock,
    createPayloadBlock,
    mundoPropertyBlock,
    getEntityBlock,
    listEntitiesBlock,
    checkContextBlock,
    getContextValueBlock
};
