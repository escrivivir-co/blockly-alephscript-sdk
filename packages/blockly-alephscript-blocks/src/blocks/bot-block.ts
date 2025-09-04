/**
 * AlephScript Bot Block
 * Basic bot connection and configuration block
 */

export const botBlock = {
  init: function(this: any) {
    this.appendDummyInput()
        .appendField("AlephScript Bot")
        .appendField(new (globalThis as any).Blockly.FieldTextInput("MyBot"), "BOT_NAME");
    
    this.appendValueInput("SERVER_URL")
        .setCheck("String")
        .appendField("Server URL:");
    
    this.appendValueInput("NAMESPACE")
        .setCheck("String")
        .appendField("Namespace:");
    
    this.appendStatementInput("BOT_ACTIONS")
        .setCheck(null)
        .appendField("Bot Actions:");
    
    this.setColour(230);
    this.setTooltip("Creates an AlephScript bot connection");
    this.setHelpUrl("https://docs.alephscript.org/blocks/bot");
  }
};

// Register the block (will be done when Blockly is available)
if (typeof globalThis !== 'undefined' && (globalThis as any).Blockly) {
  (globalThis as any).Blockly.Blocks['alephscript_bot'] = botBlock;
}

export default botBlock;
