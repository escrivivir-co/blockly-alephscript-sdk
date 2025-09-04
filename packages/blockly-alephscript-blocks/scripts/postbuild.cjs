#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

function copyBlocklyAssets() {
  const srcDir = path.join(__dirname, "..", "src");
  const distDir = path.join(__dirname, "..", "dist");

  console.log("🧩 PostBuild processing for Blockly AlephScript blocks...");

  // Ensure dist directory exists
  if (!fs.existsSync(distDir)) {
    console.log("❌ Error: dist directory not found. Run 'npm run build' first.");
    process.exit(1);
  }

  // Check if blocks are compiled
  const blocksDir = path.join(distDir, "blocks");
  if (!fs.existsSync(blocksDir)) {
    console.log("❌ Error: dist/blocks directory not found. Build may have failed.");
    process.exit(1);
  }

  // Count compiled blocks
  const blockFiles = fs.readdirSync(blocksDir).filter(file => file.endsWith('.js'));
  const typeFiles = fs.readdirSync(blocksDir).filter(file => file.endsWith('.d.ts'));

  console.log(`✅ Found ${blockFiles.length} compiled block files`);
  console.log(`✅ Found ${typeFiles.length} TypeScript definition files`);

  // Verify generators exist
  const generatorsDir = path.join(distDir, "generators");
  if (fs.existsSync(generatorsDir)) {
    const generatorFiles = fs.readdirSync(path.join(generatorsDir, "javascript")).filter(f => f.endsWith('.js'));
    console.log(`✅ Found ${generatorFiles.length} JavaScript generator files`);
  }

  // Verify toolbox exists
  const toolboxDir = path.join(distDir, "toolbox");
  if (fs.existsSync(toolboxDir)) {
    console.log("✅ Toolbox configuration compiled");
  }

  console.log("🎉 Blockly AlephScript blocks build verification completed!");
}

function main() {
  console.log("🚀 Blockly AlephScript SDK - PostBuild Verification");
  copyBlocklyAssets();
  console.log("✨ Build process completed!");
}

if (require.main === module) {
  main();
}

module.exports = { main };
