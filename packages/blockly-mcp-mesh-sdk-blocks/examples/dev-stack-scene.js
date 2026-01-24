/**
 * Example: Development Stack Scene
 * 
 * A complete scene that launches the development environment
 * with health checks and error handling.
 */

// This is the code that would be generated from a visual scene:

const mcpLauncher = window.mcpLauncher; // Provided by runtime

// Scene: Development Stack
const scene_Development_Stack = {
    name: 'Development Stack',
    onError: 'rollback',
    execute: async () => {
        try {
            // Step: Launch Core Services
            console.log('▶ Launch Core Services');
            await Promise.all([
                mcpLauncher.launchServer('devops-mcp-server', undefined),
                mcpLauncher.launchServer('prolog-mcp-server', undefined)
            ]);
            
            // Step: Wait for Core
            console.log('▶ Wait for Core');
            await mcpLauncher.waitForReady('devops-mcp-server', 10000);
            await mcpLauncher.waitForReady('prolog-mcp-server', 10000);
            
            // Step: Launch AI Services
            console.log('▶ Launch AI Services');
            if (await mcpLauncher.checkPort(3007)) {
                await mcpLauncher.launchServer('aaia-mcp-server', undefined);
            } else {
                console.warn('Port 3007 occupied, skipping AAIA server');
            }
            
            // Step: Health Check
            console.log('▶ Health Check');
            const healthResults = await mcpLauncher.healthCheckAll();
            console.info('Health check results:', healthResults);
            
        } catch (error) {
            await mcpLauncher.rollback();
            throw error;
        }
    }
};

// Execute the scene
await scene_Development_Stack.execute();
