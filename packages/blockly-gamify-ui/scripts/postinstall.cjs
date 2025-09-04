#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

/**
 * Postinstall script for blockly-gamify-ui
 * Configures the installation in consumer projects for AlephScript integration
 */

class BlocklyGamifyUIInstaller {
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
      console.log(`� Created directory: ${dirPath}`);
    }
  }

  copyDistFiles() {
    const distPath = path.join(this.packagePath, 'dist');
    const targetPath = path.join(this.consumerRoot, 'public_templates', 'blockly-gamify-ui');

    if (!fs.existsSync(distPath)) {
      console.log('⚠️  No dist files found. Run npm run build first.');
      return false;
    }

    this.ensureDirectoryExists(path.join(this.consumerRoot, 'public_templates'));
    this.ensureDirectoryExists(targetPath);

    try {
      this.copyRecursiveSync(distPath, targetPath);
      console.log(`✅ Copied dist files to: ${targetPath}`);
      return true;
    } catch (error) {
      console.error('❌ Failed to copy dist files:', error.message);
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
      "blockly-gamify-ui": {
        "enabled": true,
        "port": 4200,
        "staticPath": "./public_templates/blockly-gamify-ui",
        "routes": {
          "/blockly": {
            "type": "static",
            "path": "./public_templates/blockly-gamify-ui"
          },
          "/blockly-api": {
            "type": "proxy",
            "target": "http://localhost:4200"
          }
        },
        "integration": {
          "alephscript": true,
          "socketio": true,
          "projectStorage": "./projects",
          "templateStorage": "./templates"
        }
      }
    };

    const configPath = path.join(configDir, 'blockly-gamify-ui.json');
    fs.writeFileSync(configPath, JSON.stringify(mcpConfig, null, 2));
    console.log(`✅ Created MCP Driver configuration: ${configPath}`);
  }

  createAngularConfig() {
    const angularJson = path.join(this.consumerRoot, 'angular.json');
    
    if (fs.existsSync(angularJson)) {
      console.log('📱 Angular project detected - Blockly UI can be integrated as a lazy-loaded module');
    }

    const configPath = path.join(this.consumerRoot, 'blockly-gamify-config.json');
    const angularConfig = {
      "integration": "angular-module",
      "lazyLoad": true,
      "route": "/blockly",
      "staticAssets": "./public_templates/blockly-gamify-ui",
      "apiEndpoint": "/api/blockly"
    };

    fs.writeFileSync(configPath, JSON.stringify(angularConfig, null, 2));
    console.log(`✅ Created Angular configuration: ${configPath}`);
  }

  createNodeServerConfig() {
    const configPath = path.join(this.consumerRoot, 'blockly-gamify-config.json');
    const nodeConfig = {
      "integration": "express-middleware",
      "staticPath": "./public_templates/blockly-gamify-ui",
      "apiEndpoint": "/api/blockly",
      "socketio": {
        "enabled": true,
        "namespace": "/blockly"
      }
    };

    fs.writeFileSync(configPath, JSON.stringify(nodeConfig, null, 2));
    console.log(`✅ Created Node.js server configuration: ${configPath}`);
  }

  createGenericConfig() {
    const configPath = path.join(this.consumerRoot, 'blockly-gamify-config.json');
    const genericConfig = {
      "staticPath": "./public_templates/blockly-gamify-ui",
      "port": 4200,
      "apiEndpoint": "/api/blockly",
      "projects": "./projects",
      "templates": "./templates"
    };

    fs.writeFileSync(configPath, JSON.stringify(genericConfig, null, 2));
    console.log(`✅ Created generic configuration: ${configPath}`);
  }

  createExampleFiles() {
    const examplesDir = path.join(this.consumerRoot, 'examples', 'blockly-projects');
    this.ensureDirectoryExists(examplesDir);

    // Create a simple example project
    const exampleProject = {
      "name": "Hello AlephScript",
      "description": "A simple bot that sends a greeting message",
      "blocks": [
        {
          "type": "bot_connect",
          "id": "bot1",
          "fields": {
            "BOT_NAME": "HelloBot"
          }
        },
        {
          "type": "channel_connect",
          "id": "channel1",
          "fields": {
            "CHANNEL_NAME": "general"
          },
          "parent": "bot1"
        },
        {
          "type": "message_send",
          "id": "message1",
          "fields": {
            "MESSAGE": "Hello from AlephScript!"
          },
          "parent": "channel1"
        }
      ]
    };

    const examplePath = path.join(examplesDir, 'hello-alephscript.json');
    fs.writeFileSync(examplePath, JSON.stringify(exampleProject, null, 2));
    console.log(`✅ Created example project: ${examplePath}`);
  }

  install() {
    console.log("� Blockly Gamify UI postinstall started...");
    console.log(`📂 Consumer project root: ${this.consumerRoot}`);
    
    try {
      // Copy distribution files
      const distCopied = this.copyDistFiles();
      
      // Create configuration files
      this.createConfigurationFiles();
      
      // Create example files
      this.createExampleFiles();
      
      // Final success message
      console.log("\n🎉 Blockly Gamify UI installation completed!");
      console.log("🎮 Angular application configured for AlephScript integration");
      console.log("📁 Static files available in public_templates/");
      console.log("⚙️  Configuration files created");
      console.log("📚 Example projects available in examples/blockly-projects/");
      
      if (distCopied) {
        console.log("\n🚀 Ready to use! Check the configuration files for integration details.");
      } else {
        console.log("\n⚠️  Remember to run 'npm run build' to generate distribution files.");
      }
      
    } catch (error) {
      console.error("❌ Postinstall failed:", error.message);
      console.error(error.stack);
      process.exit(1);
    }
  }
}

function main() {
  const installer = new BlocklyGamifyUIInstaller();
  installer.install();
}

if (require.main === module) {
  main();
}

module.exports = { BlocklyGamifyUIInstaller };
