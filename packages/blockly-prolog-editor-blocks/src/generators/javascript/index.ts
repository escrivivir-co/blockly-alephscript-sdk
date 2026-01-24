/**
 * JavaScript Generators index for blockly-prolog-editor-blocks
 */

export * from './session-generators';
export * from './query-generators';
export * from './knowledge-base-generators';
export * from './template-generators';
export * from './telemetry-generators';

import { registerSessionGenerators } from './session-generators';
import { registerQueryGenerators } from './query-generators';
import { registerKnowledgeBaseGenerators } from './knowledge-base-generators';
import { registerTemplateGenerators } from './template-generators';
import { registerTelemetryGenerators } from './telemetry-generators';

/**
 * Register all Prolog Editor JavaScript generators
 */
export function registerAllPrologGenerators(): void {
  registerSessionGenerators();
  registerQueryGenerators();
  registerKnowledgeBaseGenerators();
  registerTemplateGenerators();
  registerTelemetryGenerators();
}
