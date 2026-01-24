/**
 * Toolbox configuration for Prolog Editor blocks
 * 
 * Organized in 5 categories:
 * - Sessions: Session lifecycle management
 * - Queries: Prolog queries and assertions
 * - Knowledge Base: File and database operations
 * - Templates: Local and SDK templates
 * - Telemetry: IoT and sensor-based reasoning
 */

import type { ToolboxDefinition, ToolboxItemInfo } from 'blockly/core/utils/toolbox';

/**
 * Prolog Sessions category
 */
export const prologSessionsCategory: ToolboxItemInfo = {
  kind: 'category',
  name: '🧠 Sessions',
  colour: '160',
  contents: [
    { kind: 'block', type: 'prolog_create_session' },
    { kind: 'block', type: 'prolog_create_session_simple' },
    { kind: 'block', type: 'prolog_list_sessions' },
    { kind: 'block', type: 'prolog_destroy_session' },
    { kind: 'block', type: 'prolog_get_session_resource' },
    { kind: 'block', type: 'prolog_session_lifecycle' }
  ]
};

/**
 * Prolog Queries category
 */
export const prologQueriesCategory: ToolboxItemInfo = {
  kind: 'category',
  name: '🔍 Queries',
  colour: '230',
  contents: [
    { kind: 'block', type: 'prolog_query' },
    { kind: 'block', type: 'prolog_query_with_limit' },
    { kind: 'block', type: 'prolog_query_all' },
    { kind: 'block', type: 'prolog_query_once' },
    { kind: 'block', type: 'prolog_assert_fact' },
    { kind: 'block', type: 'prolog_retract_fact' },
    { kind: 'block', type: 'prolog_decidir_accion' },
    { kind: 'block', type: 'prolog_bindings_extractor' }
  ]
};

/**
 * Prolog Knowledge Base category
 */
export const prologKnowledgeBaseCategory: ToolboxItemInfo = {
  kind: 'category',
  name: '📚 Knowledge Base',
  colour: '65',
  contents: [
    { kind: 'block', type: 'prolog_consult_file' },
    { kind: 'block', type: 'prolog_consult_brain' },
    { kind: 'block', type: 'prolog_load_rules_from_db' },
    { kind: 'block', type: 'prolog_save_rule_to_db' },
    { kind: 'block', type: 'prolog_get_rules_resource' },
    { kind: 'block', type: 'prolog_load_knowledge_base' },
    { kind: 'block', type: 'prolog_export_rules' },
    { kind: 'block', type: 'prolog_clear_knowledge_base' }
  ]
};

/**
 * Prolog Templates category
 */
export const prologTemplatesCategory: ToolboxItemInfo = {
  kind: 'category',
  name: '📋 Templates',
  colour: '45',
  contents: [
    { kind: 'block', type: 'prolog_get_templates' },
    { kind: 'block', type: 'prolog_get_template_content' },
    { kind: 'block', type: 'prolog_list_sdk_templates' },
    { kind: 'block', type: 'prolog_get_sdk_template_content' },
    { kind: 'block', type: 'prolog_get_templates_resource' },
    { kind: 'block', type: 'prolog_get_sdk_resource' },
    { kind: 'block', type: 'prolog_template_dropdown' },
    { kind: 'block', type: 'prolog_use_template' }
  ]
};

/**
 * Prolog Telemetry category
 */
export const prologTelemetryCategory: ToolboxItemInfo = {
  kind: 'category',
  name: '📡 Telemetry',
  colour: '330',
  contents: [
    { kind: 'block', type: 'prolog_get_telemetry_status' },
    { kind: 'block', type: 'prolog_get_telemetry_resource' },
    { kind: 'block', type: 'prolog_sensor_type_dropdown' },
    { kind: 'block', type: 'prolog_sbr_reasoning' },
    { kind: 'block', type: 'prolog_telemetry_to_facts' },
    { kind: 'block', type: 'prolog_telemetry_check_prompt' },
    { kind: 'block', type: 'prolog_iot_event_handler' },
    { kind: 'block', type: 'prolog_telemetry_threshold' }
  ]
};

/**
 * All Prolog categories as array for easy integration
 */
export const prologToolboxCategories: ToolboxItemInfo[] = [
  prologSessionsCategory,
  prologQueriesCategory,
  prologKnowledgeBaseCategory,
  prologTemplatesCategory,
  prologTelemetryCategory
];

/**
 * Complete Prolog Editor toolbox configuration
 */
export const prologToolboxConfig: ToolboxDefinition = {
  kind: 'categoryToolbox',
  contents: [
    {
      kind: 'category',
      name: '🧬 Prolog Editor',
      colour: '160',
      contents: [
        prologSessionsCategory,
        prologQueriesCategory,
        prologKnowledgeBaseCategory,
        prologTemplatesCategory,
        prologTelemetryCategory
      ]
    }
  ]
};

/**
 * Flat list of all Prolog block types for validation
 */
export const allPrologBlockTypes: string[] = [
  // Sessions (6)
  'prolog_create_session',
  'prolog_create_session_simple',
  'prolog_list_sessions',
  'prolog_destroy_session',
  'prolog_get_session_resource',
  'prolog_session_lifecycle',
  // Queries (8)
  'prolog_query',
  'prolog_query_with_limit',
  'prolog_query_all',
  'prolog_query_once',
  'prolog_assert_fact',
  'prolog_retract_fact',
  'prolog_decidir_accion',
  'prolog_bindings_extractor',
  // Knowledge Base (8)
  'prolog_consult_file',
  'prolog_consult_brain',
  'prolog_load_rules_from_db',
  'prolog_save_rule_to_db',
  'prolog_get_rules_resource',
  'prolog_load_knowledge_base',
  'prolog_export_rules',
  'prolog_clear_knowledge_base',
  // Templates (8)
  'prolog_get_templates',
  'prolog_get_template_content',
  'prolog_list_sdk_templates',
  'prolog_get_sdk_template_content',
  'prolog_get_templates_resource',
  'prolog_get_sdk_resource',
  'prolog_template_dropdown',
  'prolog_use_template',
  // Telemetry (8)
  'prolog_get_telemetry_status',
  'prolog_get_telemetry_resource',
  'prolog_sensor_type_dropdown',
  'prolog_sbr_reasoning',
  'prolog_telemetry_to_facts',
  'prolog_telemetry_check_prompt',
  'prolog_iot_event_handler',
  'prolog_telemetry_threshold'
];
