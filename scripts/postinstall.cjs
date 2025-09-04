#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * Blockly AlephScript SDK - PostInstall Script
 * Automatically installs the Blockly editor UI to consumer projects
 */

function main() {
  console.log('🧩 Setting up Blockly AlephScript SDK...');
  
  // Detect if we're being installed in state-machine-mcp-driver or similar
  const currentDir = process.cwd();
  const projectRoot = findProjectRoot(currentDir);
  
  if (!projectRoot) {
    console.log('📦 Blockly AlephScript SDK installed successfully!');
    console.log('ℹ️  Not in a target project - skipping UI installation.');
    return;
  }
  
  // Check if this is a compatible project
  const packageJsonPath = path.join(projectRoot, 'package.json');
  if (!fs.existsSync(packageJsonPath)) {
    console.log('📦 Blockly AlephScript SDK installed successfully!');
    return;
  }
  
  let packageJson;
  try {
    packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  } catch (error) {
    console.log('📦 Blockly AlephScript SDK installed successfully!');
    return;
  }
  
  // Check if this project needs our Blockly UI assets
  const needsBlocklyUI = packageJson.name === 'state-machine-mcp-driver' ||
                        packageJson.dependencies?.['blockly-alephscript-sdk'] ||
                        packageJson.devDependencies?.['blockly-alephscript-sdk'];
  
  if (!needsBlocklyUI) {
    console.log('📦 Blockly AlephScript SDK installed successfully!');
    console.log('ℹ️  Project does not require Blockly UI assets.');
    return;
  }
  
  // Create public_templates directory if it doesn't exist
  const publicTemplatesDir = path.join(projectRoot, 'public_templates');
  if (!fs.existsSync(publicTemplatesDir)) {
    fs.mkdirSync(publicTemplatesDir, { recursive: true });
    console.log('📁 Created public_templates directory');
  }
  
  // Install Blockly UIs
  installBlocklyGamifyUI(projectRoot);
  installBlocklyRuntimeGamifyUI(projectRoot);
  
  console.log('✅ Blockly AlephScript SDK setup completed!');
  console.log('🎯 Ready for integration with MultiUIGameManager');
}

function installBlocklyGamifyUI(projectRoot) {
  console.log('🧩 Installing Blockly Gamify UI...');
  
  // Source: our built Angular app (Angular builds to dist/project-name)
  const distDir = path.join(__dirname, '..', 'packages', 'blockly-gamify-ui', 'dist');
  const sourceDir = path.join(distDir, 'blockly-gamify-ui'); // Angular's actual build output
  
  // Fallback to dist dir if the specific project folder doesn't exist
  const actualSourceDir = fs.existsSync(sourceDir) ? sourceDir : distDir;
  
  // Target: consumer's public_templates
  const targetDir = path.join(projectRoot, 'public_templates', 'blockly-gamify-ui');
  
  if (!fs.existsSync(actualSourceDir)) {
    console.warn('⚠️ Blockly UI dist not found. Run: npm run build:ui');
    console.warn(`   Expected: ${actualSourceDir}`);
    
    // Create placeholder directory
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
      
      // Create placeholder index.html
      const placeholderHtml = `
<!DOCTYPE html>
<html>
<head>
    <title>Blockly AlephScript UI - Build Required</title>
    <style>
        body { font-family: Arial, sans-serif; text-align: center; margin-top: 100px; }
        .container { max-width: 600px; margin: 0 auto; }
        code { background: #f0f0f0; padding: 2px 4px; border-radius: 3px; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🧩 Blockly AlephScript UI</h1>
        <p>UI build is required. Please run:</p>
        <p><code>cd node_modules/blockly-alephscript-sdk && npm run build:ui</code></p>
        <p>Then restart your application.</p>
        
        <h2>🛠️ Development Setup</h2>
        <p>For development mode:</p>
        <p><code>cd node_modules/blockly-alephscript-sdk && npm run dev:ui</code></p>
    </div>
</body>
</html>`;
      
      fs.writeFileSync(path.join(targetDir, 'index.html'), placeholderHtml.trim());
      console.log('📄 Created placeholder index.html');
    }
    return;
  }
  
  // Copy Angular app files
  try {
    // Remove existing target directory first
    if (fs.existsSync(targetDir)) {
      fs.rmSync(targetDir, { recursive: true, force: true });
    }
    
    copyDirectory(actualSourceDir, targetDir);
    console.log('✅ Blockly Gamify UI installed successfully!');
    console.log(`📁 Location: ${targetDir}`);
    console.log('🌐 Available at: http://localhost:9094 (when server starts)');
  } catch (error) {
    console.error('❌ Failed to install Blockly UI:', error.message);
  }
}

function installBlocklyRuntimeGamifyUI(projectRoot) {
  console.log('🧩 Installing Blockly Runtime Gamify UI...');
  
  // Source: our built Angular app (Angular builds to dist/project-name)
  const distDir = path.join(__dirname, '..', 'packages', 'blockly-runtime-gamify-ui', 'dist');
  const sourceDir = path.join(distDir, 'blockly-runtime-gamify-ui'); // Angular's actual build output
  
  // Fallback to dist dir if the specific project folder doesn't exist
  const actualSourceDir = fs.existsSync(sourceDir) ? sourceDir : distDir;
  
  // Target: consumer's public_templates
  const targetDir = path.join(projectRoot, 'public_templates', 'blockly-runtime-gamify-ui');
  
  if (!fs.existsSync(actualSourceDir)) {
    console.warn('⚠️ Blockly Runtime UI dist not found. Run: npm run build:runtime-ui');
    console.warn(`   Expected: ${actualSourceDir}`);
    
    // Create placeholder directory
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
      
      // Create placeholder index.html
      const placeholderHtml = `
<!DOCTYPE html>
<html>
<head>
    <title>Blockly AlephScript Runtime UI - Build Required</title>
    <style>
        body { font-family: Arial, sans-serif; text-align: center; margin-top: 100px; }
        .container { max-width: 600px; margin: 0 auto; }
        code { background: #f0f0f0; padding: 2px 4px; border-radius: 3px; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🧩 Blockly AlephScript Runtime UI</h1>
        <p>Runtime UI build is required. Please run:</p>
        <p><code>cd node_modules/blockly-alephscript-sdk && npm run build:runtime-ui</code></p>
        <p>Then restart your application.</p>
        
        <h2>🛠️ Development Setup</h2>
        <p>For development mode:</p>
        <p><code>cd node_modules/blockly-alephscript-sdk && npm run dev:runtime-ui</code></p>
    </div>
</body>
</html>`;
      
      fs.writeFileSync(path.join(targetDir, 'index.html'), placeholderHtml.trim());
      console.log('📄 Created placeholder index.html for Runtime UI');
    }
    return;
  }
  
  // Copy Angular app files
  try {
    // Remove existing target directory first
    if (fs.existsSync(targetDir)) {
      fs.rmSync(targetDir, { recursive: true, force: true });
    }
    
    copyDirectory(actualSourceDir, targetDir);
    console.log('✅ Blockly Runtime Gamify UI installed successfully!');
    console.log(`📁 Location: ${targetDir}`);
    console.log('🌐 Available at: http://localhost:9099 (when server starts)');
  } catch (error) {
    console.error('❌ Failed to install Blockly Runtime UI:', error.message);
  }
}

function findProjectRoot(startDir) {
  let currentDir = startDir;
  
  while (currentDir !== path.dirname(currentDir)) {
    const packageJsonPath = path.join(currentDir, 'package.json');
    
    if (fs.existsSync(packageJsonPath)) {
      try {
        const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
        
        // Check if this looks like a target project
        if (packageJson.name === 'state-machine-mcp-driver' ||
            packageJson.dependencies?.['blockly-alephscript-sdk'] ||
            packageJson.devDependencies?.['blockly-alephscript-sdk']) {
          return currentDir;
        }
      } catch (error) {
        // Continue searching
      }
    }
    
    currentDir = path.dirname(currentDir);
  }
  
  return null;
}

function copyDirectory(source, destination) {
  if (!fs.existsSync(destination)) {
    fs.mkdirSync(destination, { recursive: true });
  }
  
  const items = fs.readdirSync(source);
  
  for (const item of items) {
    const sourcePath = path.join(source, item);
    const destinationPath = path.join(destination, item);
    
    const stat = fs.statSync(sourcePath);
    
    if (stat.isDirectory()) {
      copyDirectory(sourcePath, destinationPath);
    } else {
      fs.copyFileSync(sourcePath, destinationPath);
    }
  }
}

// Run the installation
if (require.main === module) {
  main();
}

module.exports = { main, installBlocklyGamifyUI, installBlocklyRuntimeGamifyUI };
