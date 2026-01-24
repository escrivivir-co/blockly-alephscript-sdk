/**
 * JavaScript Generators Index
 * Entry point for all MCP Mesh SDK generators
 */

export * from './launcher-generators';
export * from './server-generators';
export * from './health-generators';
export * from './scene-generators';
export * from './port-generators';
export * from './config-generators';

import { registerLauncherGenerators } from './launcher-generators';
import { registerServerGenerators } from './server-generators';
import { registerHealthGenerators } from './health-generators';
import { registerSceneGenerators } from './scene-generators';
import { registerPortGenerators } from './port-generators';
import { registerConfigGenerators } from './config-generators';

/**
 * Register all MCP Mesh SDK generators with a Blockly JavaScript generator
 */
export function registerMCPMeshGenerators(javascriptGenerator: any): void {
    registerLauncherGenerators(javascriptGenerator);
    registerServerGenerators(javascriptGenerator);
    registerHealthGenerators(javascriptGenerator);
    registerSceneGenerators(javascriptGenerator);
    registerPortGenerators(javascriptGenerator);
    registerConfigGenerators(javascriptGenerator);
    console.log('⚡ All MCP Mesh SDK generators registered');
}

export default registerMCPMeshGenerators;
