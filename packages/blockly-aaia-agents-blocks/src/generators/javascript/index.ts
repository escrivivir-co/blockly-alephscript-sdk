/**
 * AAIA Agents Blocks - JavaScript Generators
 * 
 * This module registers all JavaScript code generators for AAIA blocks.
 * The generated code uses the aaiaClient runtime for API calls.
 */

import { registerSessionGenerators } from './session-generators';
import { registerFiaGenerators } from './fia-generators';
import { registerMundoGenerators } from './mundo-generators';
import { registerEventGenerators } from './event-generators';
import { registerOrchestrationGenerators } from './orchestration-generators';

/**
 * Register all AAIA JavaScript generators
 * @param javascriptGenerator - Blockly JavaScript generator instance
 */
export function registerAAIAGenerators(javascriptGenerator: any): void {
    // Add AAIA runtime import to generated code preamble
    const originalInit = javascriptGenerator.init?.bind(javascriptGenerator);
    javascriptGenerator.init = function(workspace: any) {
        if (originalInit) {
            originalInit(workspace);
        }
        // Add imports at the top of generated code
        if (!javascriptGenerator.definitions_['aaia_imports']) {
            javascriptGenerator.definitions_['aaia_imports'] = 
                "import { aaiaClient } from '@alephscript/aaia-runtime';\n";
        }
    };

    // Register all generator categories
    registerSessionGenerators(javascriptGenerator);
    registerFiaGenerators(javascriptGenerator);
    registerMundoGenerators(javascriptGenerator);
    registerEventGenerators(javascriptGenerator);
    registerOrchestrationGenerators(javascriptGenerator);
}

// Re-export individual register functions for selective use
export {
    registerSessionGenerators,
    registerFiaGenerators,
    registerMundoGenerators,
    registerEventGenerators,
    registerOrchestrationGenerators
};
