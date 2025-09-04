/**
 * Blockly AlephScript Blocks Library
 * Main entry point for all AlephScript blocks
 */

// Import all Blockly blocks
export * from './blocks/bot-block';
export * from './blocks/message-block';
export * from './blocks/channel-block';
export * from './blocks/orchestrator-block';
export * from './blocks/room-block';
export * from './blocks/format-block';

// Import toolbox definitions
export * from './toolbox/alephscript-toolbox';

// Block configuration interface
export interface AlephScriptBlockConfig {
  botName: string;
  serverUrl: string;
  namespace: string;
  autoConnect: boolean;
}

// Export version info
export const VERSION = '0.1.0';

// Main initialization function
export function initAlephScriptBlocks(): void {
    console.log('🧩 AlephScript Blockly blocks initialized');
    // Register all blocks with Blockly workspace
    // This will be called by the Blockly editor
}

// Export block categories for toolbox
export const ALEPHSCRIPT_BLOCK_CATEGORIES = {
    BOT: 'alephscript_bot',
    MESSAGING: 'alephscript_messaging',
    CHANNELS: 'alephscript_channels',
    ORCHESTRATION: 'alephscript_orchestration',
    ROOMS: 'alephscript_rooms',
    FORMATTING: 'alephscript_formatting'
} as const;
