/**
 * AlephScript Room Block
 * Room management block
 */

export const roomBlock = {
  init: function(this: any) {
    this.appendDummyInput()
        .appendField("Room Block - TODO");
    this.setColour(280);
    this.setTooltip("AlephScript room management");
    this.setHelpUrl("https://docs.alephscript.org/blocks/room");
  }
};

// Register the block (will be done when Blockly is available)
if (typeof globalThis !== 'undefined' && (globalThis as any).Blockly) {
  (globalThis as any).Blockly.Blocks['alephscript_room'] = roomBlock;
}

export default roomBlock;
