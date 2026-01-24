/**
 * AAIA Event Blocks
 * Blocks for handling Socket.IO events from AAIA (reactive patterns)
 */

// Block: On FIA Step Event
export const onFiaStepBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("📡 On FIA Step");
        
        this.appendStatementInput("HANDLER")
            .setCheck(null)
            .appendField("do");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip("Handle FIA step completion events");
        this.setHelpUrl("https://docs.alephscript.org/aaia/events");
    }
};

// Block: On Percepto Event
export const onPerceptoBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("📡 On Percepto");
        
        this.appendDummyInput()
            .appendField("filter type")
            .appendField(new (globalThis as any).Blockly.FieldDropdown([
                ["any", "*"],
                ["sensor", "sensor"],
                ["evento", "evento"],
                ["comando", "comando"]
            ]), "FILTER_TYPE");
        
        this.appendStatementInput("HANDLER")
            .setCheck(null)
            .appendField("do");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip("Handle percepto events from the Mundo");
        this.setHelpUrl("https://docs.alephscript.org/aaia/events");
    }
};

// Block: On Eferencia Event
export const onEferenciaBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("📡 On Eferencia (FIA output)");
        
        this.appendStatementInput("HANDLER")
            .setCheck(null)
            .appendField("do");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip("Handle eferencia (output) events from FIAs");
        this.setHelpUrl("https://docs.alephscript.org/aaia/events");
    }
};

// Block: On Mundo State Change
export const onMundoStateBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("📡 On Mundo State Change");
        
        this.appendStatementInput("HANDLER")
            .setCheck(null)
            .appendField("do");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip("Handle Mundo state change events");
        this.setHelpUrl("https://docs.alephscript.org/aaia/events");
    }
};

// Block: On Session Created
export const onSessionCreatedBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("📡 On Session Created");
        
        this.appendStatementInput("HANDLER")
            .setCheck(null)
            .appendField("do");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip("Handle session creation events");
        this.setHelpUrl("https://docs.alephscript.org/aaia/events");
    }
};

// Block: On Session Destroyed
export const onSessionDestroyedBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("📡 On Session Destroyed");
        
        this.appendStatementInput("HANDLER")
            .setCheck(null)
            .appendField("do");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip("Handle session destruction events");
        this.setHelpUrl("https://docs.alephscript.org/aaia/events");
    }
};

// Block: Event Data (accessor for current event in handlers)
export const eventDataBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("event data")
            .appendField(new (globalThis as any).Blockly.FieldDropdown([
                ["full payload", "payload"],
                ["session ID", "sessionId"],
                ["FIA index", "fiaIndex"],
                ["FIA name", "fiaName"],
                ["timestamp", "timestamp"],
                ["tipo", "tipo"]
            ]), "PROPERTY");
        
        this.setOutput(true, null);
        this.setColour(330);
        this.setTooltip("Get data from the current event");
        this.setHelpUrl("https://docs.alephscript.org/aaia/events");
    }
};

// Block: Join AAIA Room
export const joinRoomBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("🚪 Join AAIA Room");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip("Join the AAIA_ROOM for real-time events");
        this.setHelpUrl("https://docs.alephscript.org/aaia/events");
    }
};

// Block: Leave AAIA Room
export const leaveRoomBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("🚪 Leave AAIA Room");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip("Leave the AAIA_ROOM");
        this.setHelpUrl("https://docs.alephscript.org/aaia/events");
    }
};

// Block: Remove Event Listener
export const removeListenerBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("🔇 Remove listener for")
            .appendField(new (globalThis as any).Blockly.FieldDropdown([
                ["FIA step", "fia_step"],
                ["Percepto", "percepto"],
                ["Eferencia", "eferencia"],
                ["Mundo state", "mundo_state"],
                ["Session created", "session_created"],
                ["Session destroyed", "session_destroyed"],
                ["All events", "*"]
            ]), "EVENT_TYPE");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(330);
        this.setTooltip("Remove an event listener");
        this.setHelpUrl("https://docs.alephscript.org/aaia/events");
    }
};

// Register blocks
export function registerEventBlocks(): void {
    const Blockly = (globalThis as any).Blockly;
    if (!Blockly?.Blocks) return;
    
    Blockly.Blocks['aaia_on_fia_step'] = onFiaStepBlock;
    Blockly.Blocks['aaia_on_percepto'] = onPerceptoBlock;
    Blockly.Blocks['aaia_on_eferencia'] = onEferenciaBlock;
    Blockly.Blocks['aaia_on_mundo_state'] = onMundoStateBlock;
    Blockly.Blocks['aaia_on_session_created'] = onSessionCreatedBlock;
    Blockly.Blocks['aaia_on_session_destroyed'] = onSessionDestroyedBlock;
    Blockly.Blocks['aaia_event_data'] = eventDataBlock;
    Blockly.Blocks['aaia_join_room'] = joinRoomBlock;
    Blockly.Blocks['aaia_leave_room'] = leaveRoomBlock;
    Blockly.Blocks['aaia_remove_listener'] = removeListenerBlock;
}

export default {
    onFiaStepBlock,
    onPerceptoBlock,
    onEferenciaBlock,
    onMundoStateBlock,
    onSessionCreatedBlock,
    onSessionDestroyedBlock,
    eventDataBlock,
    joinRoomBlock,
    leaveRoomBlock,
    removeListenerBlock
};
