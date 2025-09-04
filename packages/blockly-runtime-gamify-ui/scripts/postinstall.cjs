#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

/**
 * Postinstall script for blockly-runtime-gamify-ui
 * Configures runtime execution environment for AlephScript projects
 */

class BlocklyRuntimeGamifyUIInstaller {
  constructor() {
    this.projectRoot = this.findProjectRoot();
    this.packagePath = path.dirname(__dirname);
    this.consumerRoot = this.findConsumerRoot();
  }

  findProjectRoot() {
    let current = process.cwd();
    while (current !== path.dirname(current)) {
      if (fs.existsSync(path.join(current, 'package.json'))) {
        return current;
      }
      current = path.dirname(current);
    }
    return process.cwd();
  }

  findConsumerRoot() {
    // Look for node_modules up the tree to find the consumer project
    let current = __dirname;
    while (current !== path.dirname(current)) {
      if (current.includes('node_modules')) {
        // Go up from node_modules to find the consumer project root
        const parts = current.split(path.sep);
        const nodeModulesIndex = parts.lastIndexOf('node_modules');
        if (nodeModulesIndex > 0) {
          return parts.slice(0, nodeModulesIndex).join(path.sep);
        }
      }
      current = path.dirname(current);
    }
    return this.projectRoot;
  }

  detectProjectType() {
    const packageJsonPath = path.join(this.consumerRoot, 'package.json');
    
    if (!fs.existsSync(packageJsonPath)) {
      return 'unknown';
    }

    try {
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
      
      // Check for specific project indicators
      if (packageJson.name && packageJson.name.includes('mcp-driver')) {
        return 'mcp-driver';
      }
      
      if (packageJson.dependencies || packageJson.devDependencies) {
        const deps = { ...packageJson.dependencies, ...packageJson.devDependencies };
        
        if (deps['@angular/core']) return 'angular';
        if (deps['react']) return 'react';
        if (deps['vue']) return 'vue';
        if (deps['express'] || deps['fastify']) return 'node-server';
      }

      return 'node';
    } catch (error) {
      console.warn('⚠️  Could not parse consumer package.json:', error.message);
      return 'unknown';
    }
  }

  ensureDirectoryExists(dirPath) {
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
      console.log(`📁 Created directory: ${dirPath}`);
    }
  }

  copyDistFiles() {
    const distPath = path.join(this.packagePath, 'dist');
    const targetPath = path.join(this.consumerRoot, 'public_templates', 'blockly-runtime-gamify-ui');

    if (!fs.existsSync(distPath)) {
      console.log('⚠️  No dist files found. Run npm run build first.');
      return false;
    }

    this.ensureDirectoryExists(path.join(this.consumerRoot, 'public_templates'));
    this.ensureDirectoryExists(targetPath);

    try {
      this.copyRecursiveSync(distPath, targetPath);
      console.log(`✅ Copied runtime dist files to: ${targetPath}`);
      return true;
    } catch (error) {
      console.error('❌ Failed to copy runtime dist files:', error.message);
      return false;
    }
  }

  copyRecursiveSync(src, dest) {
    const stats = fs.statSync(src);
    
    if (stats.isDirectory()) {
      if (!fs.existsSync(dest)) {
        fs.mkdirSync(dest, { recursive: true });
      }
      
      const entries = fs.readdirSync(src);
      entries.forEach(entry => {
        const srcPath = path.join(src, entry);
        const destPath = path.join(dest, entry);
        this.copyRecursiveSync(srcPath, destPath);
      });
    } else {
      fs.copyFileSync(src, dest);
    }
  }

  createConfigurationFiles() {
    const projectType = this.detectProjectType();
    console.log(`🔍 Detected project type: ${projectType}`);

    switch (projectType) {
      case 'mcp-driver':
        this.createMCPDriverConfig();
        break;
      case 'angular':
        this.createAngularConfig();
        break;
      case 'node-server':
        this.createNodeServerConfig();
        break;
      default:
        this.createGenericConfig();
    }
  }

  createMCPDriverConfig() {
    const configDir = path.join(this.consumerRoot, 'config');
    this.ensureDirectoryExists(configDir);

    const mcpConfig = {
      "blockly-runtime-gamify-ui": {
        "enabled": true,
        "port": 5000,
        "staticPath": "./public_templates/blockly-runtime-gamify-ui",
        "routes": {
          "/runtime": {
            "type": "static",
            "path": "./public_templates/blockly-runtime-gamify-ui"
          },
          "/runtime-api": {
            "type": "proxy",
            "target": "http://localhost:5000"
          },
          "/socket.io": {
            "type": "proxy", 
            "target": "http://localhost:5000",
            "ws": true
          }
        },
        "integration": {
          "alephscript": true,
          "socketio": true,
          "executionEngine": true,
          "monitoringEnabled": true,
          "projectStorage": "./runtime-projects",
          "logsPath": "./logs/execution"
        }
      }
    };

    const configPath = path.join(configDir, 'blockly-runtime-gamify-ui.json');
    fs.writeFileSync(configPath, JSON.stringify(mcpConfig, null, 2));
    console.log(`✅ Created MCP Driver runtime configuration: ${configPath}`);
  }

  createAngularConfig() {
    const configPath = path.join(this.consumerRoot, 'blockly-runtime-config.json');
    const angularConfig = {
      "integration": "angular-module",
      "lazyLoad": true,
      "route": "/runtime",
      "staticAssets": "./public_templates/blockly-runtime-gamify-ui",
      "apiEndpoint": "/api/runtime",
      "socketio": {
        "enabled": true,
        "namespace": "/runtime"
      },
      "execution": {
        "sandboxed": true,
        "timeout": 30000,
        "maxMemory": "128mb"
      }
    };

    fs.writeFileSync(configPath, JSON.stringify(angularConfig, null, 2));
    console.log(`✅ Created Angular runtime configuration: ${configPath}`);
  }

  createNodeServerConfig() {
    const configPath = path.join(this.consumerRoot, 'blockly-runtime-config.json');
    const nodeConfig = {
      "integration": "express-middleware",
      "staticPath": "./public_templates/blockly-runtime-gamify-ui",
      "apiEndpoint": "/api/runtime",
      "port": 5000,
      "socketio": {
        "enabled": true,
        "namespace": "/runtime",
        "cors": {
          "origin": "*",
          "methods": ["GET", "POST"]
        }
      },
      "execution": {
        "sandboxed": true,
        "timeout": 30000,
        "maxMemory": "128mb",
        "allowedModules": [
          "rxjs",
          "socket.io-client"
        ]
      }
    };

    fs.writeFileSync(configPath, JSON.stringify(nodeConfig, null, 2));
    console.log(`✅ Created Node.js runtime server configuration: ${configPath}`);
  }

  createGenericConfig() {
    const configPath = path.join(this.consumerRoot, 'blockly-runtime-config.json');
    const genericConfig = {
      "staticPath": "./public_templates/blockly-runtime-gamify-ui",
      "port": 5000,
      "apiEndpoint": "/api/runtime",
      "projects": "./runtime-projects",
      "logs": "./logs/execution",
      "socketio": {
        "enabled": true,
        "namespace": "/runtime"
      },
      "execution": {
        "sandboxed": true,
        "timeout": 30000,
        "maxMemory": "128mb"
      }
    };

    fs.writeFileSync(configPath, JSON.stringify(genericConfig, null, 2));
    console.log(`✅ Created generic runtime configuration: ${configPath}`);
  }

  createExecutionEnvironment() {
    // Create directories for runtime execution
    const runtimeDir = path.join(this.consumerRoot, 'runtime-projects');
    const logsDir = path.join(this.consumerRoot, 'logs', 'execution');
    
    this.ensureDirectoryExists(runtimeDir);
    this.ensureDirectoryExists(logsDir);

    // Create example execution scripts
    const scriptsDir = path.join(this.consumerRoot, 'scripts', 'runtime');
    this.ensureDirectoryExists(scriptsDir);

    // Create execution launcher script
    const launcherScript = `#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

/**
 * Runtime launcher for blockly-runtime-gamify-ui
 * Starts the runtime environment with proper configuration
 */

const RUNTIME_PORT = process.env.RUNTIME_PORT || 5000;
const RUNTIME_HOST = process.env.RUNTIME_HOST || '0.0.0.0';

function startRuntime() {
  console.log('🚀 Starting Blockly Runtime Environment...');
  console.log(\`📡 Host: \${RUNTIME_HOST}\`);
  console.log(\`🔌 Port: \${RUNTIME_PORT}\`);

  const runtimePath = path.join(__dirname, '../../public_templates/blockly-runtime-gamify-ui');
  
  if (!require('fs').existsSync(runtimePath)) {
    console.error('❌ Runtime files not found. Please install blockly-runtime-gamify-ui first.');
    process.exit(1);
  }

  const runtime = spawn('node', [
    require.resolve('http-server/bin/http-server'),
    runtimePath,
    '-p', RUNTIME_PORT,
    '-a', RUNTIME_HOST,
    '--cors',
    '-c-1'
  ], {
    stdio: 'inherit'
  });

  runtime.on('close', (code) => {
    if (code !== 0) {
      console.error(\`❌ Runtime exited with code \${code}\`);
      process.exit(code);
    }
  });

  process.on('SIGINT', () => {
    console.log('\\n🛑 Shutting down runtime...');
    runtime.kill('SIGTERM');
    process.exit(0);
  });
}

if (require.main === module) {
  startRuntime();
}

module.exports = { startRuntime };
`;

    const launcherPath = path.join(scriptsDir, 'start-runtime.js');
    fs.writeFileSync(launcherPath, launcherScript);
    console.log(`✅ Created runtime launcher: ${launcherPath}`);
  }

  createExampleRuntimeProjects() {
    const examplesDir = path.join(this.consumerRoot, 'examples', 'runtime-projects');
    this.ensureDirectoryExists(examplesDir);

    // Create example runtime project
    const exampleRuntime = {
      "name": "Hello Runtime AlephScript",
      "description": "A runtime execution example for AlephScript bot",
      "version": "1.0.0",
      "execution": {
        "mode": "real-time",
        "monitoring": true,
        "logging": {
          "level": "info",
          "file": "./logs/execution/hello-runtime.log"
        }
      },
      "code": `// Generated from Blockly AlephScript
const bot = new AlephBot('HelloRuntimeBot');
bot.connect();

const channel = bot.channel('general');
channel.send('Hello from Runtime Environment!');

// Monitor execution
bot.on('connected', () => {
  console.log('Bot connected successfully');
});

bot.on('message', (msg) => {
  console.log('Received:', msg);
});
`,
      "blocks": [
        {
          "type": "bot_connect",
          "id": "runtime_bot1",
          "fields": {
            "BOT_NAME": "HelloRuntimeBot"
          }
        },
        {
          "type": "channel_connect", 
          "id": "runtime_channel1",
          "fields": {
            "CHANNEL_NAME": "general"
          },
          "parent": "runtime_bot1"
        },
        {
          "type": "message_send",
          "id": "runtime_message1",
          "fields": {
            "MESSAGE": "Hello from Runtime Environment!"
          },
          "parent": "runtime_channel1"
        }
      ]
    };

    const examplePath = path.join(examplesDir, 'hello-runtime-alephscript.json');
    fs.writeFileSync(examplePath, JSON.stringify(exampleRuntime, null, 2));
    console.log(`✅ Created example runtime project: ${examplePath}`);
  }

  install() {
    console.log("🏃 Blockly Runtime Gamify UI postinstall started...");
    console.log(`📂 Consumer project root: ${this.consumerRoot}`);
    
    try {
      // Copy distribution files
      const distCopied = this.copyDistFiles();
      
      // Create configuration files
      this.createConfigurationFiles();
      
      // Create execution environment
      this.createExecutionEnvironment();
      
      // Create example runtime projects
      this.createExampleRuntimeProjects();
      
      // Final success message
      console.log("\n🎉 Blockly Runtime Gamify UI installation completed!");
      console.log("🏃 Runtime execution environment configured");
      console.log("📁 Static files available in public_templates/");
      console.log("⚙️  Runtime configuration files created");
      console.log("📚 Example runtime projects available in examples/runtime-projects/");
      console.log("🚀 Runtime launcher script created in scripts/runtime/");
      
      if (distCopied) {
        console.log("\n✨ Ready for runtime execution!");
        console.log("🔗 Design projects in blockly-gamify-ui (port 4200)");
        console.log("▶️  Execute projects in blockly-runtime-gamify-ui (port 5000)");
      } else {
        console.log("\n⚠️  Remember to run 'npm run build' to generate distribution files.");
      }
      
    } catch (error) {
      console.error("❌ Runtime postinstall failed:", error.message);
      console.error(error.stack);
      process.exit(1);
    }
  }
}

function main() {
  const installer = new BlocklyRuntimeGamifyUIInstaller();
  installer.install();
}

if (require.main === module) {
  main();
}

module.exports = { BlocklyRuntimeGamifyUIInstaller };
