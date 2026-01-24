/**
 * Blocks Index
 * Re-exports all block definitions
 */

export * from './launcher-block';
export * from './server-block';
export * from './health-block';
export * from './scene-block';
export * from './port-block';
export * from './config-block';

import { registerLauncherBlocks } from './launcher-block';
import { registerServerBlocks } from './server-block';
import { registerHealthBlocks } from './health-block';
import { registerSceneBlocks } from './scene-block';
import { registerPortBlocks } from './port-block';
import { registerConfigBlocks } from './config-block';

/**
 * Register all MCP Mesh SDK blocks with Blockly
 */
export function registerAllBlocks(): void {
    registerLauncherBlocks();
    registerServerBlocks();
    registerHealthBlocks();
    registerSceneBlocks();
    registerPortBlocks();
    registerConfigBlocks();
    console.log('🧩 All MCP Mesh SDK blocks registered');
}

export default registerAllBlocks;
