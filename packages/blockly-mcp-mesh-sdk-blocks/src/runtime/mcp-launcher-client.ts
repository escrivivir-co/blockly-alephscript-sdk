/**
 * MCP Launcher Client
 * Runtime client for executing generated code against MCPLauncherServer
 */

import axios, { AxiosInstance } from 'axios';

export interface MCPLauncherConfig {
    baseUrl: string;
    port: number;
    timeout: number;
}

export interface ServerStatus {
    id: string;
    name: string;
    status: 'starting' | 'running' | 'stopping' | 'stopped' | 'error';
    pid?: number;
    port: number;
    uptime?: number;
    restartCount: number;
}

export interface HealthCheckResult {
    serverId: string;
    healthy: boolean;
    responseTime?: number;
    error?: string;
}

export interface PortCheckResult {
    port: number;
    available: boolean;
    occupiedBy?: string;
    details?: any;
}

const DEFAULT_CONFIG: MCPLauncherConfig = {
    baseUrl: 'http://localhost',
    port: 3050,
    timeout: 30000
};

/**
 * Client for MCPLauncherServer API
 * Used by blockly-runtime-gamify-ui to execute generated code
 */
export class MCPLauncherClient {
    private config: MCPLauncherConfig;
    private http: AxiosInstance;
    
    constructor(config: Partial<MCPLauncherConfig> = {}) {
        this.config = { ...DEFAULT_CONFIG, ...config };
        this.http = axios.create({
            baseURL: `${this.config.baseUrl}:${this.config.port}`,
            timeout: this.config.timeout
        });
    }
    
    /**
     * Launch a single MCP server
     */
    async launchServer(serverId: string, customConfig?: { port?: number; args?: string[]; env?: Record<string, string>; autoRestart?: boolean }): Promise<{ success: boolean; pid?: number }> {
        const response = await this.http.post('/api/launch', {
            serverId,
            customConfig
        });
        return response.data;
    }
    
    /**
     * Stop a running server
     */
    async stopServer(serverId: string, graceful: boolean = true): Promise<{ success: boolean }> {
        const response = await this.http.post('/api/stop', {
            serverId,
            graceful
        });
        return response.data;
    }
    
    /**
     * Restart a server
     */
    async restartServer(serverId: string, graceful: boolean = true): Promise<{ success: boolean }> {
        const response = await this.http.post('/api/restart', {
            serverId,
            graceful
        });
        return response.data;
    }
    
    /**
     * Launch all configured servers
     */
    async launchAllServers(healthCheck: boolean = true): Promise<Record<string, any>> {
        const response = await this.http.post('/api/launch-all', {
            healthCheck
        });
        return response.data;
    }
    
    /**
     * Get server status
     */
    async getStatus(serverId?: string): Promise<ServerStatus | ServerStatus[]> {
        const response = await this.http.get('/api/status', {
            params: { serverId }
        });
        return response.data;
    }
    
    /**
     * Health check single server
     */
    async healthCheck(serverId: string): Promise<HealthCheckResult> {
        const response = await this.http.get(`/api/health/${serverId}`);
        return response.data;
    }
    
    /**
     * Health check all servers
     */
    async healthCheckAll(): Promise<HealthCheckResult[]> {
        const response = await this.http.get('/api/health');
        return response.data;
    }
    
    /**
     * Wait for server to be ready
     */
    async waitForReady(serverId: string, timeout: number = 30000): Promise<boolean> {
        const startTime = Date.now();
        while (Date.now() - startTime < timeout) {
            try {
                const result = await this.healthCheck(serverId);
                if (result.healthy) return true;
            } catch {
                // Server not ready yet
            }
            await new Promise(resolve => setTimeout(resolve, 500));
        }
        return false;
    }
    
    /**
     * Check if server is running
     */
    async isRunning(serverId: string): Promise<boolean> {
        try {
            const status = await this.getStatus(serverId);
            if (Array.isArray(status)) return false;
            return status.status === 'running';
        } catch {
            return false;
        }
    }
    
    /**
     * Check port availability
     */
    async checkPort(port: number, includeDetails: boolean = true): Promise<PortCheckResult> {
        const response = await this.http.get('/api/port', {
            params: { port, includeDetails }
        });
        return response.data;
    }
    
    /**
     * Find available port in range
     */
    async findAvailablePort(startPort: number, endPort: number): Promise<number | null> {
        for (let port = startPort; port <= endPort; port++) {
            const result = await this.checkPort(port, false);
            if (result.available) return port;
        }
        return null;
    }
    
    /**
     * Generate VS Code MCP config
     */
    async generateVSCodeConfig(includeDescription: boolean = true, outputPath: string = '.vscode/mcp.json'): Promise<{ success: boolean; path: string }> {
        const response = await this.http.post('/api/generate-config', {
            includeDescription,
            outputPath
        });
        return response.data;
    }
    
    /**
     * Rollback - stop all servers that were started in this session
     */
    async rollback(): Promise<void> {
        const statuses = await this.getStatus();
        if (Array.isArray(statuses)) {
            for (const status of statuses) {
                if (status.status === 'running') {
                    await this.stopServer(status.id, true);
                }
            }
        }
    }
}

/**
 * Create global mcpLauncher instance for generated code
 */
export function createMCPLauncher(config?: Partial<MCPLauncherConfig>): MCPLauncherClient {
    return new MCPLauncherClient(config);
}

// Default export for convenience
export default MCPLauncherClient;
