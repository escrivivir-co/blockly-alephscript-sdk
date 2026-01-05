#!/usr/bin/env node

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
  console.log(`📡 Host: ${RUNTIME_HOST}`);
  console.log(`🔌 Port: ${RUNTIME_PORT}`);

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
      console.error(`❌ Runtime exited with code ${code}`);
      process.exit(code);
    }
  });

  process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down runtime...');
    runtime.kill('SIGTERM');
    process.exit(0);
  });
}

if (require.main === module) {
  startRuntime();
}

module.exports = { startRuntime };
