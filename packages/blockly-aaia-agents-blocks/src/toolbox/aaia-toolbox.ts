/**
 * AAIA Toolbox Definition
 * Defines the Blockly toolbox categories for AAIA Agents blocks
 */

export const AAIA_TOOLBOX = {
    kind: 'categoryToolbox',
    contents: [
        {
            kind: 'category',
            name: '🚀 AAIA Sessions',
            colour: '#9C27B0',
            contents: [
                { kind: 'block', type: 'aaia_create_session' },
                { kind: 'block', type: 'aaia_destroy_session' },
                { kind: 'block', type: 'aaia_list_sessions' },
                { kind: 'block', type: 'aaia_get_session' },
                { kind: 'block', type: 'aaia_session_id' },
                { kind: 'block', type: 'aaia_session_property' },
                { kind: 'block', type: 'aaia_with_session' }
            ]
        },
        {
            kind: 'category',
            name: '🤖 AAIA FIAs',
            colour: '#4CAF50',
            contents: [
                { kind: 'block', type: 'aaia_list_fias' },
                { kind: 'block', type: 'aaia_get_fia' },
                { kind: 'block', type: 'aaia_set_fia_state' },
                { kind: 'block', type: 'aaia_step_fia' },
                { kind: 'block', type: 'aaia_play_all_fias' },
                { kind: 'block', type: 'aaia_pause_all_fias' },
                { kind: 'block', type: 'aaia_stop_all_fias' },
                { kind: 'block', type: 'aaia_fia_property' },
                { kind: 'block', type: 'aaia_fia_index' },
                { kind: 'block', type: 'aaia_for_each_fia' }
            ]
        },
        {
            kind: 'category',
            name: '🌍 AAIA Mundo',
            colour: '#2196F3',
            contents: [
                { kind: 'block', type: 'aaia_query_mundo' },
                { kind: 'block', type: 'aaia_send_percepto' },
                { kind: 'block', type: 'aaia_percepto_type' },
                { kind: 'block', type: 'aaia_create_payload' },
                { kind: 'block', type: 'aaia_mundo_property' },
                { kind: 'block', type: 'aaia_get_entity' },
                { kind: 'block', type: 'aaia_list_entities' },
                { kind: 'block', type: 'aaia_check_context' },
                { kind: 'block', type: 'aaia_get_context_value' }
            ]
        },
        {
            kind: 'category',
            name: '📡 AAIA Events',
            colour: '#E91E63',
            contents: [
                { kind: 'block', type: 'aaia_on_fia_step' },
                { kind: 'block', type: 'aaia_on_percepto' },
                { kind: 'block', type: 'aaia_on_eferencia' },
                { kind: 'block', type: 'aaia_on_mundo_state' },
                { kind: 'block', type: 'aaia_on_session_created' },
                { kind: 'block', type: 'aaia_on_session_destroyed' },
                { kind: 'block', type: 'aaia_event_data' },
                { kind: 'block', type: 'aaia_join_room' },
                { kind: 'block', type: 'aaia_leave_room' },
                { kind: 'block', type: 'aaia_remove_listener' }
            ]
        },
        {
            kind: 'category',
            name: '🎬 AAIA Orchestration',
            colour: '#FF9800',
            contents: [
                { kind: 'block', type: 'aaia_agent_scenario' },
                { kind: 'block', type: 'aaia_cognitive_cycle' },
                { kind: 'block', type: 'aaia_until_condition' },
                { kind: 'block', type: 'aaia_parallel_agents' },
                { kind: 'block', type: 'aaia_checkpoint' },
                { kind: 'block', type: 'aaia_restore_checkpoint' },
                { kind: 'block', type: 'aaia_log_agent_state' },
                { kind: 'block', type: 'aaia_assert_agent_state' },
                { kind: 'block', type: 'aaia_wait_for_event' },
                { kind: 'block', type: 'aaia_delay' }
            ]
        }
    ]
};

/**
 * Get all AAIA block types
 */
export function getAAIABlockTypes(): string[] {
    const types: string[] = [];
    for (const category of AAIA_TOOLBOX.contents) {
        if ('contents' in category) {
            for (const block of category.contents as any[]) {
                if (block.type) {
                    types.push(block.type);
                }
            }
        }
    }
    return types;
}

/**
 * Get AAIA categories for merging with other toolboxes
 */
export function getAAIACategories(): any[] {
    return AAIA_TOOLBOX.contents;
}

export default AAIA_TOOLBOX;
