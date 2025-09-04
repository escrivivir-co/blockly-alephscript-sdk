/**
 * AlephScript Message Block
 * Send and receive messages through channels
 */

export const messageBlock = {
  init: function(this: any) {
    this.appendDummyInput()
        .appendField("Send Message")
        .appendField(new (globalThis as any).Blockly.FieldDropdown([
          ["to App Channel", "APP"],
          ["to Sys Channel", "SYS"], 
          ["to UI Channel", "UI"]
        ]), "CHANNEL");
    
    this.appendValueInput("MESSAGE")
        .setCheck("String")
        .appendField("Message:");
    
    this.appendValueInput("ROOM")
        .setCheck("String")
        .appendField("Room:");
    
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(160);
    this.setTooltip("Send a message through AlephScript channels");
    this.setHelpUrl("https://docs.alephscript.org/blocks/message");
  }
};

// Register the block (will be done when Blockly is available)
if (typeof globalThis !== 'undefined' && (globalThis as any).Blockly) {
  (globalThis as any).Blockly.Blocks['alephscript_message'] = messageBlock;
}

export default messageBlock;
