import { describe, test, expect } from '@jest/globals';

describe('Blockly AlephScript Blocks', () => {
  test('package should have correct version', () => {
    const pkg = require('../../package.json');
    expect(pkg.version).toBe('0.1.0');
  });

  test('package should define Blockly blocks', () => {
    const pkg = require('../../package.json');
    expect(pkg.blockly).toBeDefined();
    expect(pkg.blockly.blocks).toBeDefined();
    expect(pkg.blockly.blocks['alephscript-bot-block']).toBe('dist/blocks/bot-block.js');
  });

  test('should export basic types', () => {
    // This will test the index.ts file once it's properly built
    expect(true).toBe(true); // Placeholder
  });
});
