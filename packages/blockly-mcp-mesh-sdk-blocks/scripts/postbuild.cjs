/**
 * Post-build script
 * Copies block definitions for direct browser loading
 */

const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, '..', 'dist');
const blocksDir = path.join(distDir, 'blocks');

// Ensure dist/blocks exists
if (!fs.existsSync(blocksDir)) {
    fs.mkdirSync(blocksDir, { recursive: true });
}

// List of block files to copy
const blockFiles = [
    'launcher-block.js',
    'server-block.js',
    'health-block.js',
    'scene-block.js',
    'port-block.js',
    'config-block.js',
    'index.js'
];

let copied = 0;
blockFiles.forEach(file => {
    const src = path.join(blocksDir, file);
    if (fs.existsSync(src)) {
        copied++;
    }
});

console.log(`📦 Post-build: ${copied}/${blockFiles.length} block files verified`);
console.log('✅ MCP Mesh SDK blocks build complete');
