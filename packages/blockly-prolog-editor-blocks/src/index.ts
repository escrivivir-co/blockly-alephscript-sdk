/**
 * @anthropic/blockly-prolog-editor-blocks
 * 
 * Blockly blocks for MCPPrologServer - Prolog reasoning and knowledge base management via MCP.
 * 
 * ## Features
 * 
 * - **38 blocks** organized in 5 categories
 * - **Sessions**: Create, list, destroy isolated Prolog sessions
 * - **Queries**: Execute queries with backtracking, assert/retract facts
 * - **Knowledge Base**: Consult files, load/save from SQLite database
 * - **Templates**: Access local and SDK templates
 * - **Telemetry**: IoT integration for sensor-based reasoning (SBR)
 * 
 * ## Usage
 * 
 * ```typescript
 * import { registerPrologBlocks, prologToolboxCategories } from '@anthropic/blockly-prolog-editor-blocks';
 * 
 * // Register all blocks and generators
 * registerPrologBlocks();
 * 
 * // Add categories to your toolbox
 * const toolbox = {
 *   contents: [
 *     ...yourCategories,
 *     ...prologToolboxCategories
 *   ]
 * };
 * ```
 * 
 * ## MCP Server
 * 
 * | Property | Value |
 * |----------|-------|
 * | Server | MCPPrologServer |
 * | Port | 3006 |
 * | Transport | stdio |
 * | Tools | 12 |
 * | Resources | 6 |
 * | Prompts | 8 |
 * 
 * @packageDocumentation
 */

// Block definitions
export * from './blocks';
export { registerAllPrologBlocks, allPrologBlocks } from './blocks';

// JavaScript generators
export * from './generators/javascript';
export { registerAllPrologGenerators } from './generators/javascript';

// Toolbox configuration
export * from './toolbox';
export {
  prologSessionsCategory,
  prologQueriesCategory,
  prologKnowledgeBaseCategory,
  prologTemplatesCategory,
  prologTelemetryCategory,
  prologToolboxCategories,
  prologToolboxConfig,
  allPrologBlockTypes
} from './toolbox';

// Convenience imports
import { registerAllPrologBlocks } from './blocks';
import { registerAllPrologGenerators } from './generators/javascript';

/**
 * Register all Prolog Editor blocks and generators with Blockly.
 * 
 * This is the main entry point for using this package.
 * Call this once during application initialization.
 * 
 * @example
 * ```typescript
 * import { registerPrologBlocks } from '@anthropic/blockly-prolog-editor-blocks';
 * 
 * // At app startup
 * registerPrologBlocks();
 * ```
 */
export function registerPrologBlocks(): void {
  registerAllPrologBlocks();
  registerAllPrologGenerators();
}

/**
 * Package metadata
 */
export const PROLOG_BLOCKS_VERSION = '1.0.0';
export const PROLOG_BLOCKS_TOTAL = 38;
export const PROLOG_BLOCKS_CATEGORIES = 5;
