/**
 * MCP Server Catalog
 * Definitions of available MCP servers with their configurations
 */

export interface MCPServerDefinition {
    id: string;
    name: string;
    description: string;
    defaultPort: number;
    script: string;
    category: 'core' | 'ai' | 'tools' | 'data';
    healthEndpoint: string;
    color: string;
}

export const MCP_SERVER_CATALOG: MCPServerDefinition[] = [
    {
        id: 'devops-mcp-server',
        name: 'DevOps Server',
        description: 'DevOps automation and project management',
        defaultPort: 3003,
        script: 'src/MCPDevOpsServer.ts',
        category: 'tools',
        healthEndpoint: '/health',
        color: '#4CAF50'
    },
    {
        id: 'prolog-mcp-server',
        name: 'Prolog Server',
        description: 'Prolog queries and knowledge base management',
        defaultPort: 3006,
        script: 'src/MCPPrologServer.ts',
        category: 'ai',
        healthEndpoint: '/health',
        color: '#2196F3'
    },
    {
        id: 'aaia-mcp-server',
        name: 'AAIA Server',
        description: 'AAIA FIAs runtime and mundo management',
        defaultPort: 3007,
        script: 'src/MCPAAIAServer.ts',
        category: 'ai',
        healthEndpoint: '/health',
        color: '#9C27B0'
    },
    {
        id: 'typed-prompt-mcp-server',
        name: 'TypedPrompt Server',
        description: 'Schema validation and ontology management',
        defaultPort: 3020,
        script: 'src/MCPTypedPromptServer.ts',
        category: 'ai',
        healthEndpoint: '/health',
        color: '#FF9800'
    },
    {
        id: 'launcher-server',
        name: 'Launcher Server',
        description: 'Server orchestration and lifecycle management',
        defaultPort: 3050,
        script: 'src/MCPLauncherServer.ts',
        category: 'core',
        healthEndpoint: '/health',
        color: '#F44336'
    },
    {
        id: 'state-machine-server',
        name: 'State Machine Server',
        description: 'X+1 state machine and transitions',
        defaultPort: 3004,
        script: 'src/MCPStateMachineServer.ts',
        category: 'core',
        healthEndpoint: '/health',
        color: '#00BCD4'
    },
    {
        id: 'wiki-mcp-browser',
        name: 'Wiki Browser',
        description: 'Wikipedia browsing and search',
        defaultPort: 3002,
        script: 'src/MCPWikiServer.ts',
        category: 'data',
        healthEndpoint: '/health',
        color: '#795548'
    },
    {
        id: 'xplus1-server',
        name: 'XPlus1 Server',
        description: 'X+1 control and management',
        defaultPort: 3001,
        script: 'src/MCPXPlus1Server.ts',
        category: 'core',
        healthEndpoint: '/health',
        color: '#607D8B'
    }
];

export function getServerById(id: string): MCPServerDefinition | undefined {
    return MCP_SERVER_CATALOG.find(s => s.id === id);
}

export function getServersByCategory(category: MCPServerDefinition['category']): MCPServerDefinition[] {
    return MCP_SERVER_CATALOG.filter(s => s.category === category);
}

export function getServerDropdownOptions(): [string, string][] {
    return MCP_SERVER_CATALOG.map(s => [s.name, s.id]);
}

export default MCP_SERVER_CATALOG;
