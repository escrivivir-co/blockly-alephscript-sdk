/**
 * Block definitions index for blockly-prolog-editor-blocks
 */

export * from './session-blocks';
export * from './query-blocks';
export * from './knowledge-base-blocks';
export * from './template-blocks';
export * from './telemetry-blocks';

import { sessionBlocks, registerSessionBlocks } from './session-blocks';
import { queryBlocks, registerQueryBlocks } from './query-blocks';
import { knowledgeBaseBlocks, registerKnowledgeBaseBlocks } from './knowledge-base-blocks';
import { templateBlocks, registerTemplateBlocks } from './template-blocks';
import { telemetryBlocks, registerTelemetryBlocks } from './telemetry-blocks';

/**
 * All Prolog Editor blocks
 */
export const allPrologBlocks = [
  ...sessionBlocks,
  ...queryBlocks,
  ...knowledgeBaseBlocks,
  ...templateBlocks,
  ...telemetryBlocks
];

/**
 * Register all Prolog Editor blocks with Blockly
 */
export function registerAllPrologBlocks(): void {
  registerSessionBlocks();
  registerQueryBlocks();
  registerKnowledgeBaseBlocks();
  registerTemplateBlocks();
  registerTelemetryBlocks();
}
