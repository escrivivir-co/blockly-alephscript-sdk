/**
 * Example: Basic Scene Configuration
 * 
 * This example shows how to use blockly-mcp-mesh-sdk-blocks
 * to create a scene that launches the development stack.
 */

import Blockly from 'blockly';
import { javascriptGenerator } from 'blockly/javascript';
import { 
    initMCPMeshBlocks, 
    MCP_MESH_TOOLBOX, 
    registerMCPMeshGenerators,
    createMCPLauncher 
} from 'blockly-mcp-mesh-sdk-blocks';

// 1. Initialize blocks
initMCPMeshBlocks();

// 2. Register code generators
registerMCPMeshGenerators(javascriptGenerator);

// 3. Create workspace with MCP Mesh toolbox
const workspace = Blockly.inject('blocklyDiv', {
    toolbox: MCP_MESH_TOOLBOX,
    grid: {
        spacing: 20,
        length: 3,
        colour: '#ccc',
        snap: true
    },
    zoom: {
        controls: true,
        wheel: true,
        startScale: 1.0,
        maxScale: 3,
        minScale: 0.3,
        scaleSpeed: 1.2
    }
});

// 4. Generate and execute code
async function runScene() {
    // Generate JavaScript from blocks
    const code = javascriptGenerator.workspaceToCode(workspace);
    console.log('Generated code:', code);
    
    // Create launcher client
    const mcpLauncher = createMCPLauncher({
        baseUrl: 'http://localhost',
        port: 3050
    });
    
    // Execute the generated code
    const AsyncFunction = Object.getPrototypeOf(async function(){}).constructor;
    const fn = new AsyncFunction('mcpLauncher', code);
    
    try {
        await fn(mcpLauncher);
        console.log('Scene executed successfully!');
    } catch (error) {
        console.error('Scene execution failed:', error);
    }
}

// Export for use in runtime
export { workspace, runScene };
