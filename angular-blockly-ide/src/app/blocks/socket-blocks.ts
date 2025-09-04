import * as Blockly from 'blockly/core';
import { javascriptGenerator } from 'blockly/javascript';

// Socket.IO Connection Block
Blockly.Blocks['socketio_create_connection'] = {
  init: function() {
    this.appendValueInput("URL")
        .setCheck("String")
        .appendField("connect to Socket.IO server");
    this.appendValueInput("OPTIONS")
        .setCheck(null)
        .appendField("with options");
    this.setInputsInline(true);
    this.setOutput(true, "SocketConnection");
    this.setColour("#A65C81");
    this.setTooltip("Create a connection to a Socket.IO server");
    this.setHelpUrl("https://socket.io/docs/v4/client-api/#socket");
  }
};

javascriptGenerator.forBlock['socketio_create_connection'] = function(block, generator) {
  const url = generator.valueToCode(block, 'URL', javascriptGenerator.ORDER_ATOMIC) || '"http://localhost:3000"';
  const options = generator.valueToCode(block, 'OPTIONS', javascriptGenerator.ORDER_ATOMIC) || '{}';
  
  const code = `io(${url}, ${options})`;
  return [code, javascriptGenerator.ORDER_FUNCTION_CALL];
};

// Socket.IO Emit Block
Blockly.Blocks['socketio_emit'] = {
  init: function() {
    this.appendValueInput("SOCKET")
        .setCheck("SocketConnection")
        .appendField("socket");
    this.appendValueInput("EVENT")
        .setCheck("String")
        .appendField("emit event");
    this.appendValueInput("DATA")
        .setCheck(null)
        .appendField("with data");
    this.setInputsInline(true);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#A65C81");
    this.setTooltip("Emit an event to the Socket.IO server");
    this.setHelpUrl("https://socket.io/docs/v4/client-api/#socket-emit");
  }
};

javascriptGenerator.forBlock['socketio_emit'] = function(block, generator) {
  const socket = generator.valueToCode(block, 'SOCKET', javascriptGenerator.ORDER_MEMBER) || 'socket';
  const event = generator.valueToCode(block, 'EVENT', javascriptGenerator.ORDER_ATOMIC) || '"message"';
  const data = generator.valueToCode(block, 'DATA', javascriptGenerator.ORDER_ATOMIC) || 'null';
  
  const code = `${socket}.emit(${event}, ${data});\n`;
  return code;
};

// Socket.IO On Event Block
Blockly.Blocks['socketio_on'] = {
  init: function() {
    this.appendValueInput("SOCKET")
        .setCheck("SocketConnection")
        .appendField("socket");
    this.appendValueInput("EVENT")
        .setCheck("String")
        .appendField("listen for event");
    this.appendStatementInput("CALLBACK")
        .setCheck(null)
        .appendField("do");
    this.setInputsInline(true);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#A65C81");
    this.setTooltip("Listen for events from the Socket.IO server");
    this.setHelpUrl("https://socket.io/docs/v4/client-api/#socket-on");
  }
};

javascriptGenerator.forBlock['socketio_on'] = function(block, generator) {
  const socket = generator.valueToCode(block, 'SOCKET', javascriptGenerator.ORDER_MEMBER) || 'socket';
  const event = generator.valueToCode(block, 'EVENT', javascriptGenerator.ORDER_ATOMIC) || '"message"';
  const callback = generator.statementToCode(block, 'CALLBACK');
  
  const code = `${socket}.on(${event}, function(data) {\n${callback}});\n`;
  return code;
};

// Socket.IO Disconnect Block
Blockly.Blocks['socketio_disconnect'] = {
  init: function() {
    this.appendValueInput("SOCKET")
        .setCheck("SocketConnection")
        .appendField("disconnect socket");
    this.setInputsInline(true);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#A65C81");
    this.setTooltip("Disconnect from the Socket.IO server");
    this.setHelpUrl("https://socket.io/docs/v4/client-api/#socket-disconnect");
  }
};

javascriptGenerator.forBlock['socketio_disconnect'] = function(block, generator) {
  const socket = generator.valueToCode(block, 'SOCKET', javascriptGenerator.ORDER_MEMBER) || 'socket';
  
  const code = `${socket}.disconnect();\n`;
  return code;
};

// Debug Breakpoint Block
Blockly.Blocks['debug_breakpoint'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("debugger breakpoint");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#A65C5C");
    this.setTooltip("Set a debugger breakpoint here");
    this.setHelpUrl("https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger");
  }
};

javascriptGenerator.forBlock['debug_breakpoint'] = function(block, generator) {
  return 'debugger;\n';
};

// Debug Log Block
Blockly.Blocks['debug_log'] = {
  init: function() {
    this.appendValueInput("MESSAGE")
        .setCheck(null)
        .appendField("debug log");
    this.appendValueInput("LEVEL")
        .setCheck("String")
        .appendField("level");
    this.setInputsInline(true);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#A65C5C");
    this.setTooltip("Log debug information to console");
    this.setHelpUrl("https://developer.mozilla.org/en-US/docs/Web/API/Console");
  }
};

javascriptGenerator.forBlock['debug_log'] = function(block, generator) {
  const message = generator.valueToCode(block, 'MESSAGE', javascriptGenerator.ORDER_ATOMIC) || '""';
  const level = generator.valueToCode(block, 'LEVEL', javascriptGenerator.ORDER_ATOMIC) || '"log"';
  
  const code = `console[${level}](${message});\n`;
  return code;
};

// Debug Assert Block
Blockly.Blocks['debug_assert'] = {
  init: function() {
    this.appendValueInput("CONDITION")
        .setCheck("Boolean")
        .appendField("assert");
    this.appendValueInput("MESSAGE")
        .setCheck("String")
        .appendField("message");
    this.setInputsInline(true);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#A65C5C");
    this.setTooltip("Assert a condition for debugging");
    this.setHelpUrl("https://developer.mozilla.org/en-US/docs/Web/API/Console/assert");
  }
};

javascriptGenerator.forBlock['debug_assert'] = function(block, generator) {
  const condition = generator.valueToCode(block, 'CONDITION', javascriptGenerator.ORDER_ATOMIC) || 'false';
  const message = generator.valueToCode(block, 'MESSAGE', javascriptGenerator.ORDER_ATOMIC) || '"Assertion failed"';
  
  const code = `console.assert(${condition}, ${message});\n`;
  return code;
};