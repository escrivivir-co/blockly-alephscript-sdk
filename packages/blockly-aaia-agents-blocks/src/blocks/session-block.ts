/**
 * AAIA Session Blocks
 * Blocks for creating and managing AAIA sessions with FIAs and Mundos
 */

import { APP_CATALOG, getAppDropdownOptions } from '../catalog/app-catalog';

// Block: Create Session
export const createSessionBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("🚀 Create AAIA Session")
            .appendField(new (globalThis as any).Blockly.FieldDropdown(getAppDropdownOptions), "APP_ID");
        
        this.appendValueInput("SESSION_NAME")
            .setCheck("String")
            .appendField("name");
        
        this.setOutput(true, "AAIASession");
        this.setColour(280);
        this.setTooltip("Create a new AAIA session with the specified app configuration");
        this.setHelpUrl("https://docs.alephscript.org/aaia/sessions");
    }
};

// Block: Destroy Session
export const destroySessionBlock = {
    init: function(this: any) {
        this.appendValueInput("SESSION")
            .setCheck("AAIASession")
            .appendField("🛑 Destroy Session");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(0);
        this.setTooltip("Destroy an AAIA session and free all resources");
        this.setHelpUrl("https://docs.alephscript.org/aaia/sessions");
    }
};

// Block: List Sessions
export const listSessionsBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("📋 List AAIA Sessions");
        
        this.setOutput(true, "Array");
        this.setColour(280);
        this.setTooltip("Get all active AAIA sessions");
        this.setHelpUrl("https://docs.alephscript.org/aaia/sessions");
    }
};

// Block: Get Session
export const getSessionBlock = {
    init: function(this: any) {
        this.appendValueInput("SESSION_ID")
            .setCheck("String")
            .appendField("🔍 Get Session");
        
        this.setOutput(true, "AAIASession");
        this.setColour(280);
        this.setTooltip("Get session details by ID");
        this.setHelpUrl("https://docs.alephscript.org/aaia/sessions");
    }
};

// Block: Session ID
export const sessionIdBlock = {
    init: function(this: any) {
        this.appendDummyInput()
            .appendField("Session ID")
            .appendField(new (globalThis as any).Blockly.FieldTextInput("session_001"), "SESSION_ID");
        
        this.setOutput(true, "String");
        this.setColour(280);
        this.setTooltip("A session identifier");
        this.setHelpUrl("https://docs.alephscript.org/aaia/sessions");
    }
};

// Block: Session Property
export const sessionPropertyBlock = {
    init: function(this: any) {
        this.appendValueInput("SESSION")
            .setCheck("AAIASession")
            .appendField("get");
        
        this.appendDummyInput()
            .appendField(new (globalThis as any).Blockly.FieldDropdown([
                ["session ID", "sessionId"],
                ["app ID", "appId"],
                ["FIA count", "fiaCount"],
                ["created at", "createdAt"],
                ["status", "status"]
            ]), "PROPERTY");
        
        this.setOutput(true, null);
        this.setColour(280);
        this.setTooltip("Get a property from an AAIA session");
        this.setHelpUrl("https://docs.alephscript.org/aaia/sessions");
    }
};

// Block: With Session (context manager)
export const withSessionBlock = {
    init: function(this: any) {
        this.appendValueInput("APP_ID")
            .setCheck("String")
            .appendField("📦 With AAIA Session for app");
        
        this.appendStatementInput("DO")
            .setCheck(null)
            .appendField("do");
        
        this.appendDummyInput()
            .appendField("auto-destroy")
            .appendField(new (globalThis as any).Blockly.FieldCheckbox("TRUE"), "AUTO_DESTROY");
        
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(280);
        this.setTooltip("Create a session, execute actions, then optionally destroy it");
        this.setHelpUrl("https://docs.alephscript.org/aaia/sessions");
    }
};

// Register blocks
export function registerSessionBlocks(): void {
    const Blockly = (globalThis as any).Blockly;
    if (!Blockly?.Blocks) return;
    
    Blockly.Blocks['aaia_create_session'] = createSessionBlock;
    Blockly.Blocks['aaia_destroy_session'] = destroySessionBlock;
    Blockly.Blocks['aaia_list_sessions'] = listSessionsBlock;
    Blockly.Blocks['aaia_get_session'] = getSessionBlock;
    Blockly.Blocks['aaia_session_id'] = sessionIdBlock;
    Blockly.Blocks['aaia_session_property'] = sessionPropertyBlock;
    Blockly.Blocks['aaia_with_session'] = withSessionBlock;
}

export default {
    createSessionBlock,
    destroySessionBlock,
    listSessionsBlock,
    getSessionBlock,
    sessionIdBlock,
    sessionPropertyBlock,
    withSessionBlock
};
