/**
 * AlephScript Format Block
 * Message formatting block
 */

export const formatBlock = {
  init: function(this: any) {
    this.appendDummyInput()
        .appendField("Format Block - TODO");
    this.setColour(60);
    this.setTooltip("AlephScript message formatting");
    this.setHelpUrl("https://docs.alephscript.org/blocks/format");
  }
};

// Register the block (will be done when Blockly is available)
if (typeof globalThis !== 'undefined' && (globalThis as any).Blockly) {
  (globalThis as any).Blockly.Blocks['alephscript_format'] = formatBlock;
}

export default formatBlock;
