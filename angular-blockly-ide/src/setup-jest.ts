// ====================================
// SETUP DE TESTING INFRASTRUCTURE
// ====================================

// Mock globals necesarios para testing
(global as any).console = {
  ...console,
  error: jest.fn(),
  warn: jest.fn(),
  log: jest.fn()
};

// Mock para Blockly
(global as any).Blockly = {
  getMainWorkspace: jest.fn(),
  inject: jest.fn(),
  Xml: {
    workspaceToDom: jest.fn(),
    domToText: jest.fn(),
    textToDom: jest.fn(),
    domToWorkspace: jest.fn()
  },
  JavaScript: {
    workspaceToCode: jest.fn()
  }
};

// Mock para Socket.io
jest.mock('socket.io-client', () => ({
  io: jest.fn(() => ({
    on: jest.fn(),
    emit: jest.fn(),
    connect: jest.fn(),
    disconnect: jest.fn(),
    connected: false,
    off: jest.fn()
  }))
}));

// Configuración básica para tests
beforeEach(() => {
  jest.clearAllMocks();
});