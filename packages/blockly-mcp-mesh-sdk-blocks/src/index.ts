/**
 * Blockly MCP Mesh SDK Blocks Library
 * Main entry point for MCP Server orchestration blocks
 */

// Import all Blockly blocks (from barrel with registerAllBlocks)
export * from './blocks';

// Import toolbox definitions
export * from './toolbox/mcp-mesh-toolbox';

// Import generators
export * from './generators/javascript';

// Import server catalog
export * from './catalog/server-catalog';

// Import runtime client
export * from './runtime/mcp-launcher-client';

// Block configuration interface
export interface MCPMeshBlockConfig {
  launcherUrl: string;
  launcherPort: number;
  autoConnect: boolean;
  healthCheckInterval: number;
}

// Default configuration
export const DEFAULT_MCP_MESH_CONFIG: MCPMeshBlockConfig = {
  launcherUrl: 'http://localhost',
  launcherPort: 3050,
  autoConnect: true,
  healthCheckInterval: 30000
};

// Export version info
export const VERSION = '0.1.0';

// Main initialization function
export function initMCPMeshBlocks(config?: Partial<MCPMeshBlockConfig>): void {
    const finalConfig = { ...DEFAULT_MCP_MESH_CONFIG, ...config };
    console.log('🚀 MCP Mesh SDK Blockly blocks initialized', finalConfig);
    // Register all blocks with Blockly workspace
}

// Export block categories for toolbox
export const MCP_MESH_BLOCK_CATEGORIES = {
    LAUNCHER: 'mcp_launcher',
    SERVERS: 'mcp_servers',
    HEALTH: 'mcp_health',
    SCENES: 'mcp_scenes',
    PORTS: 'mcp_ports',
    CONFIG: 'mcp_config'
} as const;

// Server IDs from MCPLauncherServer
export const MCP_SERVER_IDS = {
    DEVOPS: 'devops-mcp-server',
    PROLOG: 'prolog-mcp-server',
    AAIA: 'aaia-mcp-server',
    TYPED_PROMPT: 'typed-prompt-mcp-server',
    LAUNCHER: 'launcher-server',
    STATE_MACHINE: 'state-machine-server',
    WIKI: 'wiki-mcp-browser',
    XPLUS1: 'xplus1-server'
} as const;
