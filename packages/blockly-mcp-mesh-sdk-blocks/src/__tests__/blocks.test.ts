/**
 * Block Registration Tests
 */

import { registerAllBlocks } from '../blocks';
import { MCP_SERVER_CATALOG, getServerById, getServersByCategory } from '../catalog/server-catalog';

describe('Block Registration', () => {
    beforeEach(() => {
        // Reset Blockly.Blocks
        (globalThis as any).Blockly.Blocks = {};
    });

    it('should register all launcher blocks', () => {
        registerAllBlocks();
        
        expect((globalThis as any).Blockly.Blocks['mcp_launch_server']).toBeDefined();
        expect((globalThis as any).Blockly.Blocks['mcp_stop_server']).toBeDefined();
        expect((globalThis as any).Blockly.Blocks['mcp_restart_server']).toBeDefined();
        expect((globalThis as any).Blockly.Blocks['mcp_launch_all_servers']).toBeDefined();
    });

    it('should register all server blocks', () => {
        registerAllBlocks();
        
        expect((globalThis as any).Blockly.Blocks['mcp_server']).toBeDefined();
        expect((globalThis as any).Blockly.Blocks['mcp_server_devops']).toBeDefined();
        expect((globalThis as any).Blockly.Blocks['mcp_server_prolog']).toBeDefined();
        expect((globalThis as any).Blockly.Blocks['mcp_server_aaia']).toBeDefined();
    });

    it('should register all health blocks', () => {
        registerAllBlocks();
        
        expect((globalThis as any).Blockly.Blocks['mcp_health_check']).toBeDefined();
        expect((globalThis as any).Blockly.Blocks['mcp_health_check_all']).toBeDefined();
        expect((globalThis as any).Blockly.Blocks['mcp_get_status']).toBeDefined();
    });

    it('should register all scene blocks', () => {
        registerAllBlocks();
        
        expect((globalThis as any).Blockly.Blocks['mcp_scene']).toBeDefined();
        expect((globalThis as any).Blockly.Blocks['mcp_scene_step']).toBeDefined();
        expect((globalThis as any).Blockly.Blocks['mcp_parallel']).toBeDefined();
        expect((globalThis as any).Blockly.Blocks['mcp_delay']).toBeDefined();
    });
});

describe('Server Catalog', () => {
    it('should have all expected servers', () => {
        expect(MCP_SERVER_CATALOG.length).toBeGreaterThanOrEqual(8);
    });

    it('should find server by ID', () => {
        const devops = getServerById('devops-mcp-server');
        expect(devops).toBeDefined();
        expect(devops?.defaultPort).toBe(3003);
    });

    it('should filter servers by category', () => {
        const aiServers = getServersByCategory('ai');
        expect(aiServers.length).toBeGreaterThanOrEqual(3);
        expect(aiServers.every(s => s.category === 'ai')).toBe(true);
    });

    it('should return undefined for unknown server', () => {
        const unknown = getServerById('unknown-server');
        expect(unknown).toBeUndefined();
    });
});
