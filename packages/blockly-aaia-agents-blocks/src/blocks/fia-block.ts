/**
 * AAIA FIA Blocks
 * Blocks for operating FIAs (Formas de Inteligencia Artificial)
 */

// Block: List FIAs
export const listFiasBlock = {
    init: function(this: any) {
        this.appendValueInput("SESSION")
            .setCheck("AAIASession")
            .appendField("🤖 List FIAs in");
        
        this.setOutput(true, "Array");
        this.setColour(160);
        this.setTooltip("List all FIAs in the session");
        this.setHelpUrl("https://docs.alephscript.org/aaia/fias");
    }
};

// Block: Get FIA by Index
export const getFiaBlock = {
    init: function(this: any) {
        this.appendValueInput("SESSION")
            .setCheck("AAIASession")
            .appendField("🤖 Get FIA");
        
        this.appendValueInput("INDEX")
            .setCheck("Number")
            .appendField("at index");
        
        this.setOutput(true, "FIA");
        this.setColour(160);
        this.setTooltip("Get a specific FIA by its index");
        this.setHelpUrl("https://docs.alephscript.org/aaia/fias");
    }
};

// Block: Set FIA State
export const setFiaStateBlock = {
    init: function(this: any) {
        this.appendValueInput("SESSION")
            .setCheck("AAIASession")
            .appendField("⚡ Set FIA state in");
        
        this.appendValueInput("FIA_INDEX")
            .setCheck("Number")
            .appendField("FIA index");
        
        this.appendDummyInput()
            .appendField("to")
            .appendField(new (globalThis as any).Blockly.FieldDropdown([
                ["▶️ PLAY", "PLAY"],
                ["⏸️ PAUSE", "PAUSE"],
                ["⏹️ STOP", "STOP"],
                ["⏯️ PLAY_STEP", "PLAY_STEP"]
            ]), "STATE");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(160);
        this.setTooltip("Change the run state of a FIA (PLAY, PAUSE, STOP, PLAY_STEP)");
        this.setHelpUrl("https://docs.alephscript.org/aaia/fias");
    }
};

// Block: Step FIA
export const stepFiaBlock = {
    init: function(this: any) {
        this.appendValueInput("SESSION")
            .setCheck("AAIASession")
            .appendField("🦶 Step FIA in");
        
        this.appendValueInput("FIA_INDEX")
            .setCheck("Number")
            .appendField("FIA index");
        
        this.setOutput(true, "FIAStepResult");
        this.setColour(160);
        this.setTooltip("Execute a single reasoning step on a FIA");
        this.setHelpUrl("https://docs.alephscript.org/aaia/fias");
    }
};

// Block: Play All FIAs
export const playAllFiasBlock = {
    init: function(this: any) {
        this.appendValueInput("SESSION")
            .setCheck("AAIASession")
            .appendField("▶️ Play ALL FIAs in");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(160);
        this.setTooltip("Start all FIAs in the session");
        this.setHelpUrl("https://docs.alephscript.org/aaia/fias");
    }
};

// Block: Pause All FIAs
export const pauseAllFiasBlock = {
    init: function(this: any) {
        this.appendValueInput("SESSION")
            .setCheck("AAIASession")
            .appendField("⏸️ Pause ALL FIAs in");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(160);
        this.setTooltip("Pause all FIAs in the session");
        this.setHelpUrl("https://docs.alephscript.org/aaia/fias");
    }
};

// Block: Stop All FIAs
export const stopAllFiasBlock = {
    init: function(this: any) {
        this.appendValueInput("SESSION")
            .setCheck("AAIASession")
            .appendField("⏹️ Stop ALL FIAs in");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(0);
        this.setTooltip("Stop all FIAs in the session");
        this.setHelpUrl("https://docs.alephscript.org/aaia/fias");
    }
};

// Block: FIA Property
export const fiaPropertyBlock = {
    init: function(this: any) {
        this.appendValueInput("FIA")
            .setCheck("FIA")
            .appendField("get");
        
        this.appendDummyInput()
            .appendField(new (globalThis as any).Blockly.FieldDropdown([
                ["name", "nombre"],
                ["state", "runState"],
                ["paradigm", "paradigma"],
                ["cycle count", "ciclos"],
                ["last eferencia", "ultimaEferencia"]
            ]), "PROPERTY");
        
        this.setOutput(true, null);
        this.setColour(160);
        this.setTooltip("Get a property from a FIA");
        this.setHelpUrl("https://docs.alephscript.org/aaia/fias");
    }
};

// Block: FIA Index
export const fiaIndexBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("FIA index")
            .appendField(new (globalThis as any).Blockly.FieldNumber(0, 0, 99), "INDEX");
        
        this.setOutput(true, "Number");
        this.setColour(160);
        this.setTooltip("A FIA index number");
        this.setHelpUrl("https://docs.alephscript.org/aaia/fias");
    }
};

// Block: For Each FIA
export const forEachFiaBlock = {
    init: function(this: any) {
        this.appendValueInput("SESSION")
            .setCheck("AAIASession")
            .appendField("🔄 For each FIA in");
        
        this.appendStatementInput("DO")
            .setCheck(null)
            .appendField("do");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(160);
        this.setTooltip("Iterate over all FIAs in a session");
        this.setHelpUrl("https://docs.alephscript.org/aaia/fias");
    }
};

// Register blocks
export function registerFiaBlocks(): void {
    const Blockly = (globalThis as any).Blockly;
    if (!Blockly?.Blocks) return;
    
    Blockly.Blocks['aaia_list_fias'] = listFiasBlock;
    Blockly.Blocks['aaia_get_fia'] = getFiaBlock;
    Blockly.Blocks['aaia_set_fia_state'] = setFiaStateBlock;
    Blockly.Blocks['aaia_step_fia'] = stepFiaBlock;
    Blockly.Blocks['aaia_play_all_fias'] = playAllFiasBlock;
    Blockly.Blocks['aaia_pause_all_fias'] = pauseAllFiasBlock;
    Blockly.Blocks['aaia_stop_all_fias'] = stopAllFiasBlock;
    Blockly.Blocks['aaia_fia_property'] = fiaPropertyBlock;
    Blockly.Blocks['aaia_fia_index'] = fiaIndexBlock;
    Blockly.Blocks['aaia_for_each_fia'] = forEachFiaBlock;
}

export default {
    listFiasBlock,
    getFiaBlock,
    setFiaStateBlock,
    stepFiaBlock,
    playAllFiasBlock,
    pauseAllFiasBlock,
    stopAllFiasBlock,
    fiaPropertyBlock,
    fiaIndexBlock,
    forEachFiaBlock
};
