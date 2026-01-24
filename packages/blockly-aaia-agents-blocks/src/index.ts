/**
 * blockly-aaia-agents-blocks
 * 
 * Blockly blocks for designing and orchestrating AAIA autonomous agents.
 * Provides visual programming for FIAs (Formas de Inteligencia Artificial),
 * cognitive cycles, mundo interactions, and event-driven scenarios.
 * 
 * @packageDocumentation
 */

// Blocks
export * from './blocks';
export { registerAllBlocks } from './blocks';

// Generators
export * from './generators';
export { registerAAIAGenerators } from './generators/javascript';

// Toolbox
export * from './toolbox';
export { AAIA_TOOLBOX, getAAIACategories } from './toolbox/aaia-toolbox';

// Catalog
export * from './catalog';
export { APP_CATALOG, getApp, listApps } from './catalog/app-catalog';

// Runtime
export * from './runtime';
export { aaiaClient, createAAIAClient, AAIAClient } from './runtime/aaia-client';

// Types
export type {
    AAIASession,
    AAIAFia,
    AAIAMundo,
    AAIAEntity,
    AAIAPercepto,
    AAIAStepResult,
    AAIAClientConfig
} from './runtime/aaia-client';
