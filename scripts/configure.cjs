#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

/**
 * Configuration Script for Blockly AlephScript SDK
 * Sets up consumer projects with appropriate configurations
 */

class BlocklySDKConfigurator {
  constructor() {
    this.sdkRoot = path.dirname(__dirname);
    this.templatesDir = path.join(this.sdkRoot, 'templates');
    this.targetRoot = process.cwd();
  }

  detectProjectType() {
    const packageJsonPath = path.join(this.targetRoot, 'package.json');
    
    if (!fs.existsSync(packageJsonPath)) {
      return 'unknown';
    }

    try {
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
      
      // Check for specific project indicators
      if (packageJson.name && packageJson.name.includes('mcp-driver')) {
        return 'mcp-driver';
      }
      
      if (packageJson.name && packageJson.name.includes('xplus1-app')) {
        return 'xplus1-app';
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
      console.warn('⚠️  Could not parse target package.json:', error.message);
      return 'unknown';
    }
  }

  ensureDirectoryExists(dirPath) {
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
      console.log(`📁 Created directory: ${dirPath}`);
    }
  }

  copyTemplate(templateName, targetPath, customizations = {}) {
    const templatePath = path.join(this.templatesDir, templateName);
    
    if (!fs.existsSync(templatePath)) {
      console.error(`❌ Template not found: ${templateName}`);
      return false;
    }

    try {
      let templateContent = fs.readFileSync(templatePath, 'utf8');
      
      // Apply customizations
      Object.entries(customizations).forEach(([key, value]) => {
        const placeholder = new RegExp(`\\{\\{${key}\\}\\}`, 'g');
        templateContent = templateContent.replace(placeholder, value);
      });

      // Parse and re-stringify JSON templates to ensure proper formatting
      if (templatePath.endsWith('.json')) {
        const parsed = JSON.parse(templateContent);
        templateContent = JSON.stringify(parsed, null, 2);
      }

      fs.writeFileSync(targetPath, templateContent);
      console.log(`✅ Created configuration: ${targetPath}`);
      return true;
    } catch (error) {
      console.error(`❌ Failed to copy template ${templateName}:`, error.message);
      return false;
    }
  }

  configureForMCPDriver() {
    console.log('🔧 Configuring for MCP Driver project...');
    
    // Create configuration directories
    const configDir = path.join(this.targetRoot, 'config');
    const examplesDir = path.join(this.targetRoot, 'examples');
    
    this.ensureDirectoryExists(configDir);
    this.ensureDirectoryExists(examplesDir);

    // Copy xplus1 configuration template
    const templatePath = 'mcp-driver-examples/xplus1-config.json';
    const targetPath = path.join(examplesDir, 'xplus1-app', 'xplus1-config.json');
    
    this.ensureDirectoryExists(path.dirname(targetPath));
    
    const customizations = {
      projectName: path.basename(this.targetRoot),
      timestamp: new Date().toISOString(),
      sdkVersion: this.getSDKVersion()
    };

    return this.copyTemplate(templatePath, targetPath, customizations);
  }

  configureForXplus1App() {
    console.log('🔧 Configuring for xplus1-app specifically...');
    
    // Copy the xplus1 specific configuration
    const templatePath = 'mcp-driver-examples/xplus1-config.json';
    const targetPath = path.join(this.targetRoot, 'xplus1-config.json');

    const customizations = {
      projectName: 'xplus1-app',
      timestamp: new Date().toISOString(),
      sdkVersion: this.getSDKVersion(),
      host: process.env.BLOCKLY_HOST || '0.0.0.0',
      designPort: process.env.BLOCKLY_DESIGN_PORT || '4200',
      runtimePort: process.env.BLOCKLY_RUNTIME_PORT || '5000'
    };

    const success = this.copyTemplate(templatePath, targetPath, customizations);
    
    if (success) {
      // Create additional setup files
      this.createXplus1SetupScript();
      this.createXplus1StartupScripts();
    }

    return success;
  }

  createXplus1SetupScript() {
    const setupScript = `#!/bin/bash

# xplus1-app Blockly AlephScript Setup Script
echo "🚀 Setting up Blockly AlephScript for xplus1-app..."

# Create necessary directories
mkdir -p projects/blockly
mkdir -p templates/blockly
mkdir -p runtime-projects
mkdir -p logs/execution
mkdir -p exports/blockly
mkdir -p public_templates

echo "📁 Directories created successfully"

# Install npm dependencies if needed
if [ ! -d "node_modules/blockly-alephscript-sdk" ]; then
  echo "📦 Installing Blockly AlephScript SDK..."
  npm install blockly-alephscript-sdk
fi

# Build the UI components if source is available
if [ -d "node_modules/blockly-alephscript-sdk/packages" ]; then
  echo "🔨 Building Blockly UI components..."
  cd node_modules/blockly-alephscript-sdk
  npm run build:all
  cd ../..
fi

# Copy configuration files
if [ -f "xplus1-config.json" ]; then
  cp xplus1-config.json config/blockly-config.json
  echo "⚙️  Configuration file copied to config/"
fi

echo "✅ xplus1-app Blockly setup completed!"
echo "🎯 Ready to use Blockly AlephScript"
echo ""
echo "Next steps:"
echo "  1. Start design environment: npm run blockly:design"
echo "  2. Start runtime environment: npm run blockly:runtime"
echo "  3. Open http://localhost:4200 for design"
echo "  4. Open http://localhost:5000 for runtime"
`;

    const setupPath = path.join(this.targetRoot, 'scripts', 'setup-blockly.sh');
    this.ensureDirectoryExists(path.dirname(setupPath));
    fs.writeFileSync(setupPath, setupScript);
    
    // Make executable on Unix systems
    try {
      fs.chmodSync(setupPath, '755');
    } catch (error) {
      // Ignore chmod errors on Windows
    }
    
    console.log(`✅ Created setup script: ${setupPath}`);
  }

  createXplus1StartupScripts() {
    // Create package.json scripts section addition
    const packageJsonPath = path.join(this.targetRoot, 'package.json');
    
    if (fs.existsSync(packageJsonPath)) {
      try {
        const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
        
        // Add Blockly-specific scripts
        packageJson.scripts = packageJson.scripts || {};
        
        const blocklyScripts = {
          "blockly:setup": "bash scripts/setup-blockly.sh",
          "blockly:design": "cd node_modules/blockly-alephscript-sdk/packages/blockly-gamify-ui && npm start",
          "blockly:runtime": "cd node_modules/blockly-alephscript-sdk/packages/blockly-runtime-gamify-ui && npm start",
          "blockly:build": "cd node_modules/blockly-alephscript-sdk && npm run build:all",
          "blockly:dev": "npm run blockly:design & npm run blockly:runtime",
          "blockly:status": "echo 'Design UI: http://localhost:4200' && echo 'Runtime UI: http://localhost:5000'"
        };

        // Merge scripts without overwriting existing ones
        Object.entries(blocklyScripts).forEach(([key, value]) => {
          if (!packageJson.scripts[key]) {
            packageJson.scripts[key] = value;
          }
        });

        fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
        console.log('✅ Added Blockly scripts to package.json');
      } catch (error) {
        console.warn('⚠️  Could not update package.json scripts:', error.message);
      }
    }
  }

  getSDKVersion() {
    try {
      const packagePath = path.join(this.sdkRoot, 'package.json');
      const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
      return packageJson.version;
    } catch (error) {
      return '0.1.0';
    }
  }

  showConfiguration() {
    console.log('\n📋 Current Configuration Summary:');
    console.log('================================');
    console.log(`📂 Target Project: ${path.basename(this.targetRoot)}`);
    console.log(`📦 SDK Version: ${this.getSDKVersion()}`);
    
    const configFiles = [];
    
    // Check for configuration files
    const possibleConfigs = [
      'xplus1-config.json',
      'config/blockly-config.json',
      'blockly-gamify-config.json',
      'blockly-runtime-config.json'
    ];

    possibleConfigs.forEach(configPath => {
      const fullPath = path.join(this.targetRoot, configPath);
      if (fs.existsSync(fullPath)) {
        configFiles.push(configPath);
      }
    });

    if (configFiles.length > 0) {
      console.log('⚙️  Configuration Files:');
      configFiles.forEach(file => console.log(`   ✅ ${file}`));
    } else {
      console.log('⚠️  No configuration files found');
    }

    // Check for public templates
    const publicTemplatesDir = path.join(this.targetRoot, 'public_templates');
    if (fs.existsSync(publicTemplatesDir)) {
      const templates = fs.readdirSync(publicTemplatesDir);
      if (templates.length > 0) {
        console.log('🎨 UI Templates:');
        templates.forEach(template => console.log(`   ✅ ${template}`));
      }
    }

    console.log('\n🚀 Available Commands:');
    console.log('  npm run blockly:setup     - Run initial setup');
    console.log('  npm run blockly:design    - Start design environment'); 
    console.log('  npm run blockly:runtime   - Start runtime environment');
    console.log('  npm run blockly:dev       - Start both environments');
    console.log('  npm run blockly:status    - Show service URLs');
  }

  configure() {
    console.log('🔧 Blockly AlephScript SDK Configurator');
    console.log('======================================');
    console.log(`📂 Target Directory: ${this.targetRoot}`);
    
    const projectType = this.detectProjectType();
    console.log(`🔍 Detected Project Type: ${projectType}`);
    
    let success = false;

    switch (projectType) {
      case 'mcp-driver':
        success = this.configureForMCPDriver();
        break;
      case 'xplus1-app':
        success = this.configureForXplus1App();
        break;
      default:
        console.log('🔧 Applying generic configuration...');
        // Add generic configuration logic here if needed
        success = true;
    }

    if (success) {
      this.showConfiguration();
      console.log('\n🎉 Configuration completed successfully!');
      console.log('🏁 Ready to use Blockly AlephScript SDK');
    } else {
      console.error('\n❌ Configuration failed');
      process.exit(1);
    }
  }
}

function main() {
  const configurator = new BlocklySDKConfigurator();
  configurator.configure();
}

if (require.main === module) {
  main();
}

module.exports = { BlocklySDKConfigurator };
