// Jest setup file for Blockly AlephScript blocks tests
// Mock Blockly workspace for testing

global.Blockly = {
  Blocks: {},
  JavaScript: {},
  Block: class MockBlock {
    constructor() {
      this.type = '';
      this.category = '';
    }
  }
};

// Mock Socket.IO client for testing
jest.mock('socket.io-client', () => ({
  io: jest.fn(() => ({
    on: jest.fn(),
    emit: jest.fn(),
    disconnect: jest.fn(),
    connected: false
  }))
}));
