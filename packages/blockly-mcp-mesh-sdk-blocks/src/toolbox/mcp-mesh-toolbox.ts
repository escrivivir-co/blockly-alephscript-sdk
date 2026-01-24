/**
 * MCP Mesh SDK Toolbox Definition
 * Complete toolbox for server orchestration
 */

export const MCP_MESH_TOOLBOX = {
    "kind": "categoryToolbox",
    "contents": [
        {
            "kind": "category",
            "name": "🚀 Launcher",
            "colour": 120,
            "contents": [
                {
                    "kind": "block",
                    "type": "mcp_launch_server"
                },
                {
                    "kind": "block",
                    "type": "mcp_stop_server"
                },
                {
                    "kind": "block",
                    "type": "mcp_restart_server"
                },
                {
                    "kind": "block",
                    "type": "mcp_launch_all_servers"
                },
                {
                    "kind": "block",
                    "type": "mcp_launch_server_with_config"
                }
            ]
        },
        {
            "kind": "category",
            "name": "📦 Servers",
            "colour": 210,
            "contents": [
                {
                    "kind": "block",
                    "type": "mcp_server"
                },
                {
                    "kind": "block",
                    "type": "mcp_server_devops"
                },
                {
                    "kind": "block",
                    "type": "mcp_server_prolog"
                },
                {
                    "kind": "block",
                    "type": "mcp_server_aaia"
                },
                {
                    "kind": "block",
                    "type": "mcp_server_typed_prompt"
                },
                {
                    "kind": "block",
                    "type": "mcp_server_id"
                },
                {
                    "kind": "block",
                    "type": "mcp_server_list"
                }
            ]
        },
        {
            "kind": "category",
            "name": "💚 Health",
            "colour": 160,
            "contents": [
                {
                    "kind": "block",
                    "type": "mcp_health_check"
                },
                {
                    "kind": "block",
                    "type": "mcp_health_check_all"
                },
                {
                    "kind": "block",
                    "type": "mcp_get_status"
                },
                {
                    "kind": "block",
                    "type": "mcp_status_property"
                },
                {
                    "kind": "block",
                    "type": "mcp_wait_ready"
                },
                {
                    "kind": "block",
                    "type": "mcp_is_running"
                }
            ]
        },
        {
            "kind": "category",
            "name": "🎬 Scenes",
            "colour": 330,
            "contents": [
                {
                    "kind": "block",
                    "type": "mcp_scene"
                },
                {
                    "kind": "block",
                    "type": "mcp_scene_step"
                },
                {
                    "kind": "block",
                    "type": "mcp_parallel"
                },
                {
                    "kind": "block",
                    "type": "mcp_sequential"
                },
                {
                    "kind": "block",
                    "type": "mcp_scene_condition"
                },
                {
                    "kind": "block",
                    "type": "mcp_delay"
                },
                {
                    "kind": "block",
                    "type": "mcp_log"
                },
                {
                    "kind": "block",
                    "type": "mcp_retry"
                }
            ]
        },
        {
            "kind": "category",
            "name": "🔌 Ports",
            "colour": 290,
            "contents": [
                {
                    "kind": "block",
                    "type": "mcp_check_port"
                },
                {
                    "kind": "block",
                    "type": "mcp_check_port_details"
                },
                {
                    "kind": "block",
                    "type": "mcp_port_number"
                },
                {
                    "kind": "block",
                    "type": "mcp_server_default_port"
                },
                {
                    "kind": "block",
                    "type": "mcp_find_available_port"
                },
                {
                    "kind": "block",
                    "type": "mcp_port_range"
                }
            ]
        },
        {
            "kind": "category",
            "name": "⚙️ Config",
            "colour": 60,
            "contents": [
                {
                    "kind": "block",
                    "type": "mcp_server_config"
                },
                {
                    "kind": "block",
                    "type": "mcp_generate_vscode_config"
                },
                {
                    "kind": "block",
                    "type": "mcp_env_var"
                },
                {
                    "kind": "block",
                    "type": "mcp_env_map"
                },
                {
                    "kind": "block",
                    "type": "mcp_launcher_url"
                },
                {
                    "kind": "block",
                    "type": "mcp_health_check_interval"
                },
                {
                    "kind": "block",
                    "type": "mcp_command_args"
                }
            ]
        }
    ]
};

/**
 * Compact toolbox for embedding in other toolboxes
 */
export const MCP_MESH_TOOLBOX_COMPACT = {
    "kind": "category",
    "name": "MCP Mesh SDK",
    "colour": 230,
    "contents": MCP_MESH_TOOLBOX.contents
};

/**
 * Get toolbox content for a specific category
 */
export function getToolboxCategory(categoryName: string) {
    return MCP_MESH_TOOLBOX.contents.find(
        (c: any) => c.name.includes(categoryName)
    );
}

export default MCP_MESH_TOOLBOX;
