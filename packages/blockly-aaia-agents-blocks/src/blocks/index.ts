/**
 * Blocks Index
 * Re-exports all block definitions
 */

export * from './session-block';
export * from './fia-block';
export * from './mundo-block';
export * from './event-block';
export * from './orchestration-block';

import { registerSessionBlocks } from './session-block';
import { registerFiaBlocks } from './fia-block';
import { registerMundoBlocks } from './mundo-block';
import { registerEventBlocks } from './event-block';
import { registerOrchestrationBlocks } from './orchestration-block';

/**
 * Register all AAIA Agents blocks with Blockly
 */
export function registerAllBlocks(): void {
    registerSessionBlocks();
    registerFiaBlocks();
    registerMundoBlocks();
    registerEventBlocks();
    registerOrchestrationBlocks();
    console.log('🤖 All AAIA Agents blocks registered');
}

export default registerAllBlocks;
