/**
 * AlephScript Blockly Blocks
 * Main export for all Blockly block definitions
 */

// Import all blocks
import { botBlock } from './bot-block';
import { messageBlock } from './message-block';
import { channelBlock } from './channel-block';
import { orchestratorBlock } from './orchestrator-block';
import { roomBlock } from './room-block';
import { formatBlock } from './format-block';

// Export all blocks
export {
  botBlock,
  messageBlock,
  channelBlock,
  orchestratorBlock,
  roomBlock,
  formatBlock
};

// Export as default collection
export default {
  botBlock,
  messageBlock,
  channelBlock,
  orchestratorBlock,
  roomBlock,
  formatBlock
};
