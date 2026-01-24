// Jest setup file

// Mock Blockly global
global.Blockly = {
  Blocks: {},
  FieldDropdown: class {
    constructor(options) {
      this.options = options;
    }
  },
  FieldTextInput: class {
    constructor(text) {
      this.text = text;
    }
  },
  FieldNumber: class {
    constructor(value, min, max) {
      this.value = value;
      this.min = min;
      this.max = max;
    }
  },
  FieldCheckbox: class {
    constructor(state) {
      this.state = state;
    }
  }
};

// Mock globalThis.Blockly
globalThis.Blockly = global.Blockly;
