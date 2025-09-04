import * as Blockly from 'blockly/core';
import { javascriptGenerator, Order } from 'blockly/javascript';

// =====================
// 🤖 BOT SYSTEM BLOCKS
// =====================

// Bot Create Block
Blockly.Blocks['bot_create'] = {
  init: function() {
    this.appendValueInput("NAME")
        .setCheck("String")
        .appendField("create bot with name");
    this.setOutput(true, "Bot");
    this.setColour("#4A90E2");
    this.setTooltip("Create a new bot instance");
    this.setHelpUrl("");
  }
};

javascriptGenerator.forBlock['bot_create'] = function(block, generator) {
  const name = generator.valueToCode(block, 'NAME', Order.ATOMIC) || '"MyBot"';
  const code = `new ChatBot(${name})`;
  return [code, Order.NEW];
};

// Bot Set Name Block
Blockly.Blocks['bot_set_name'] = {
  init: function() {
    this.appendValueInput("BOT")
        .setCheck("Bot")
        .appendField("set bot");
    this.appendValueInput("NAME")
        .setCheck("String")
        .appendField("name to");
    this.setInputsInline(true);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#4A90E2");
    this.setTooltip("Set bot name");
  }
};

javascriptGenerator.forBlock['bot_set_name'] = function(block, generator) {
  const bot = generator.valueToCode(block, 'BOT', Order.MEMBER) || 'bot';
  const name = generator.valueToCode(block, 'NAME', Order.ATOMIC) || '"Bot"';
  return `${bot}.setName(${name});\n`;
};

// Bot Set Avatar Block
Blockly.Blocks['bot_set_avatar'] = {
  init: function() {
    this.appendValueInput("BOT")
        .setCheck("Bot")
        .appendField("set bot");
    this.appendValueInput("AVATAR")
        .setCheck("String")
        .appendField("avatar to");
    this.setInputsInline(true);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#4A90E2");
    this.setTooltip("Set bot avatar emoji");
  }
};

javascriptGenerator.forBlock['bot_set_avatar'] = function(block, generator) {
  const bot = generator.valueToCode(block, 'BOT', Order.MEMBER) || 'bot';
  const avatar = generator.valueToCode(block, 'AVATAR', Order.ATOMIC) || '"🤖"';
  return `${bot}.setAvatar(${avatar});\n`;
};

// Bot On Command Block
Blockly.Blocks['bot_on_command'] = {
  init: function() {
    this.appendValueInput("BOT")
        .setCheck("Bot")
        .appendField("when bot");
    this.appendValueInput("COMMAND")
        .setCheck("String")
        .appendField("receives command");
    this.appendStatementInput("HANDLER")
        .setCheck(null)
        .appendField("do");
    this.setInputsInline(true);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#4A90E2");
    this.setTooltip("Handle bot command");
  }
};

javascriptGenerator.forBlock['bot_on_command'] = function(block, generator) {
  const bot = generator.valueToCode(block, 'BOT', Order.MEMBER) || 'bot';
  const command = generator.valueToCode(block, 'COMMAND', Order.ATOMIC) || '"/help"';
  const handler = generator.statementToCode(block, 'HANDLER');
  
  return `${bot}.onCommand(${command}, function(message, channel) {\n${handler}});\n`;
};

// Bot Respond Block
Blockly.Blocks['bot_respond'] = {
  init: function() {
    this.appendValueInput("BOT")
        .setCheck("Bot")
        .appendField("bot");
    this.appendValueInput("CHANNEL")
        .setCheck("Channel")
        .appendField("respond to channel");
    this.appendValueInput("MESSAGE")
        .setCheck("Message")
        .appendField("with message");
    this.setInputsInline(true);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#4A90E2");
    this.setTooltip("Bot responds to a channel");
  }
};

javascriptGenerator.forBlock['bot_respond'] = function(block, generator) {
  const bot = generator.valueToCode(block, 'BOT', Order.MEMBER) || 'bot';
  const channel = generator.valueToCode(block, 'CHANNEL', Order.MEMBER) || 'channel';
  const message = generator.valueToCode(block, 'MESSAGE', Order.ATOMIC) || 'message';
  
  return `${bot}.respond(${channel}, ${message});\n`;
};

// =====================
// 💬 MESSAGE BLOCKS  
// =====================

// Message Create Block
Blockly.Blocks['message_create'] = {
  init: function() {
    this.appendValueInput("TEXT")
        .setCheck("String")
        .appendField("create message");
    this.appendValueInput("AUTHOR")
        .setCheck("String")
        .appendField("from");
    this.setInputsInline(true);
    this.setOutput(true, "Message");
    this.setColour("#7ED321");
    this.setTooltip("Create a new message");
  }
};

javascriptGenerator.forBlock['message_create'] = function(block, generator) {
  const text = generator.valueToCode(block, 'TEXT', Order.ATOMIC) || '""';
  const author = generator.valueToCode(block, 'AUTHOR', Order.ATOMIC) || '"Anonymous"';
  
  const code = `new ChatMessage(${text}, ${author})`;
  return [code, Order.NEW];
};

// Message Text Block
Blockly.Blocks['message_text'] = {
  init: function() {
    this.appendValueInput("MESSAGE")
        .setCheck("Message")
        .appendField("text of message");
    this.setOutput(true, "String");
    this.setColour("#7ED321");
    this.setTooltip("Get message text");
  }
};

javascriptGenerator.forBlock['message_text'] = function(block, generator) {
  const message = generator.valueToCode(block, 'MESSAGE', Order.MEMBER) || 'message';
  return [`${message}.text`, Order.MEMBER];
};

// Message Author Block  
Blockly.Blocks['message_author'] = {
  init: function() {
    this.appendValueInput("MESSAGE")
        .setCheck("Message")
        .appendField("author of message");
    this.setOutput(true, "String");
    this.setColour("#7ED321");
    this.setTooltip("Get message author");
  }
};

javascriptGenerator.forBlock['message_author'] = function(block, generator) {
  const message = generator.valueToCode(block, 'MESSAGE', Order.MEMBER) || 'message';
  return [`${message}.author`, Order.MEMBER];
};

// Message Timestamp Block
Blockly.Blocks['message_timestamp'] = {
  init: function() {
    this.appendValueInput("MESSAGE")
        .setCheck("Message")
        .appendField("timestamp of message");
    this.setOutput(true, "String");
    this.setColour("#7ED321");
    this.setTooltip("Get message timestamp");
  }
};

javascriptGenerator.forBlock['message_timestamp'] = function(block, generator) {
  const message = generator.valueToCode(block, 'MESSAGE', Order.MEMBER) || 'message';
  return [`${message}.timestamp`, Order.MEMBER];
};

// Message Type Block
Blockly.Blocks['message_type'] = {
  init: function() {
    this.appendDummyInput()
        .appendField("message type")
        .appendField(new Blockly.FieldDropdown([
          ["text", "text"],
          ["command", "command"], 
          ["system", "system"],
          ["bot", "bot"]
        ]), "TYPE");
    this.setOutput(true, "String");
    this.setColour("#7ED321");
    this.setTooltip("Message type selector");
  }
};

javascriptGenerator.forBlock['message_type'] = function(block, generator) {
  const type = block.getFieldValue('TYPE');
  return [`"${type}"`, Order.ATOMIC];
};

// Message Data Block
Blockly.Blocks['message_data'] = {
  init: function() {
    this.appendValueInput("MESSAGE")
        .setCheck("Message")
        .appendField("data of message");
    this.setOutput(true, null);
    this.setColour("#7ED321");
    this.setTooltip("Get message data object");
  }
};

javascriptGenerator.forBlock['message_data'] = function(block, generator) {
  const message = generator.valueToCode(block, 'MESSAGE', Order.MEMBER) || 'message';
  return [`${message}.data`, Order.MEMBER];
};

// =====================
// 📡 CHANNEL BLOCKS
// =====================

// Channel Create Block
Blockly.Blocks['channel_create'] = {
  init: function() {
    this.appendValueInput("URL")
        .setCheck("String")
        .appendField("create channel to");
    this.setOutput(true, "Channel");
    this.setColour("#F5A623");
    this.setTooltip("Create a Socket.IO channel connection");
  }
};

javascriptGenerator.forBlock['channel_create'] = function(block, generator) {
  const url = generator.valueToCode(block, 'URL', Order.ATOMIC) || '"http://localhost:3001"';
  const code = `new ChatChannel(${url})`;
  return [code, Order.NEW];
};

// Channel Connect Block
Blockly.Blocks['channel_connect'] = {
  init: function() {
    this.appendValueInput("CHANNEL")
        .setCheck("Channel")
        .appendField("connect channel");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#F5A623");
    this.setTooltip("Connect to the channel");
  }
};

javascriptGenerator.forBlock['channel_connect'] = function(block, generator) {
  const channel = generator.valueToCode(block, 'CHANNEL', Order.MEMBER) || 'channel';
  return `${channel}.connect();\n`;
};

// Channel Send Block
Blockly.Blocks['channel_send'] = {
  init: function() {
    this.appendValueInput("CHANNEL")
        .setCheck("Channel")
        .appendField("channel");
    this.appendValueInput("MESSAGE")
        .setCheck("Message")
        .appendField("send message");
    this.setInputsInline(true);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#F5A623");
    this.setTooltip("Send message through channel");
  }
};

javascriptGenerator.forBlock['channel_send'] = function(block, generator) {
  const channel = generator.valueToCode(block, 'CHANNEL', Order.MEMBER) || 'channel';
  const message = generator.valueToCode(block, 'MESSAGE', Order.ATOMIC) || 'message';
  return `${channel}.send(${message});\n`;
};

// Channel Listen Block
Blockly.Blocks['channel_listen'] = {
  init: function() {
    this.appendValueInput("CHANNEL")
        .setCheck("Channel")
        .appendField("when channel");
    this.appendValueInput("EVENT")
        .setCheck("String")
        .appendField("receives");
    this.appendStatementInput("HANDLER")
        .setCheck(null)
        .appendField("do");
    this.setInputsInline(true);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#F5A623");
    this.setTooltip("Listen for events on channel");
  }
};

javascriptGenerator.forBlock['channel_listen'] = function(block, generator) {
  const channel = generator.valueToCode(block, 'CHANNEL', Order.MEMBER) || 'channel';
  const event = generator.valueToCode(block, 'EVENT', Order.ATOMIC) || '"message"';
  const handler = generator.statementToCode(block, 'HANDLER');
  
  return `${channel}.on(${event}, function(data) {\n  const receivedMessage = data;\n${handler}});\n`;
};

// Channel Join Room Block
Blockly.Blocks['channel_join_room'] = {
  init: function() {
    this.appendValueInput("CHANNEL")
        .setCheck("Channel")
        .appendField("channel");
    this.appendValueInput("ROOM")
        .setCheck("String")
        .appendField("join room");
    this.setInputsInline(true);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#F5A623");
    this.setTooltip("Join a room in the channel");
  }
};

javascriptGenerator.forBlock['channel_join_room'] = function(block, generator) {
  const channel = generator.valueToCode(block, 'CHANNEL', Order.MEMBER) || 'channel';
  const room = generator.valueToCode(block, 'ROOM', Order.ATOMIC) || '"general"';
  return `${channel}.joinRoom(${room});\n`;
};

// Channel Leave Room Block
Blockly.Blocks['channel_leave_room'] = {
  init: function() {
    this.appendValueInput("CHANNEL")
        .setCheck("Channel")
        .appendField("channel");
    this.appendValueInput("ROOM")
        .setCheck("String")
        .appendField("leave room");
    this.setInputsInline(true);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#F5A623");
    this.setTooltip("Leave a room in the channel");
  }
};

javascriptGenerator.forBlock['channel_leave_room'] = function(block, generator) {
  const channel = generator.valueToCode(block, 'CHANNEL', Order.MEMBER) || 'channel';
  const room = generator.valueToCode(block, 'ROOM', Order.ATOMIC) || '"general"';
  return `${channel}.leaveRoom(${room});\n`;
};

// Channel Broadcast Block
Blockly.Blocks['channel_broadcast'] = {
  init: function() {
    this.appendValueInput("CHANNEL")
        .setCheck("Channel")
        .appendField("channel");
    this.appendValueInput("ROOM")
        .setCheck("String")
        .appendField("broadcast to room");
    this.appendValueInput("MESSAGE")
        .setCheck("Message")
        .appendField("message");
    this.setInputsInline(true);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#F5A623");
    this.setTooltip("Broadcast message to all users in room");
  }
};

javascriptGenerator.forBlock['channel_broadcast'] = function(block, generator) {
  const channel = generator.valueToCode(block, 'CHANNEL', Order.MEMBER) || 'channel';
  const room = generator.valueToCode(block, 'ROOM', Order.ATOMIC) || '"general"';
  const message = generator.valueToCode(block, 'MESSAGE', Order.ATOMIC) || 'message';
  return `${channel}.broadcast(${room}, ${message});\n`;
};

// =====================
// 🏠 ROOM BLOCKS
// =====================

// Room Create Block
Blockly.Blocks['room_create'] = {
  init: function() {
    this.appendValueInput("NAME")
        .setCheck("String")
        .appendField("create room");
    this.setOutput(true, "Room");
    this.setColour("#9013FE");
    this.setTooltip("Create a new chat room");
  }
};

javascriptGenerator.forBlock['room_create'] = function(block, generator) {
  const name = generator.valueToCode(block, 'NAME', Order.ATOMIC) || '"general"';
  const code = `new ChatRoom(${name})`;
  return [code, Order.NEW];
};

// Room Join Block
Blockly.Blocks['room_join'] = {
  init: function() {
    this.appendValueInput("ROOM")
        .setCheck("Room")
        .appendField("join room");
    this.appendValueInput("USER")
        .setCheck("String")
        .appendField("as user");
    this.setInputsInline(true);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#9013FE");
    this.setTooltip("Join a room as a user");
  }
};

javascriptGenerator.forBlock['room_join'] = function(block, generator) {
  const room = generator.valueToCode(block, 'ROOM', Order.MEMBER) || 'room';
  const user = generator.valueToCode(block, 'USER', Order.ATOMIC) || '"user"';
  return `${room}.join(${user});\n`;
};

// Room Leave Block
Blockly.Blocks['room_leave'] = {
  init: function() {
    this.appendValueInput("ROOM")
        .setCheck("Room")
        .appendField("leave room");
    this.appendValueInput("USER")
        .setCheck("String")
        .appendField("user");
    this.setInputsInline(true);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#9013FE");
    this.setTooltip("Leave a room");
  }
};

javascriptGenerator.forBlock['room_leave'] = function(block, generator) {
  const room = generator.valueToCode(block, 'ROOM', Order.MEMBER) || 'room';
  const user = generator.valueToCode(block, 'USER', Order.ATOMIC) || '"user"';
  return `${room}.leave(${user});\n`;
};

// Room List Users Block
Blockly.Blocks['room_list_users'] = {
  init: function() {
    this.appendValueInput("ROOM")
        .setCheck("Room")
        .appendField("users in room");
    this.setOutput(true, "Array");
    this.setColour("#9013FE");
    this.setTooltip("Get list of users in room");
  }
};

javascriptGenerator.forBlock['room_list_users'] = function(block, generator) {
  const room = generator.valueToCode(block, 'ROOM', Order.MEMBER) || 'room';
  return [`${room}.getUsers()`, Order.MEMBER];
};

// Room Send To All Block
Blockly.Blocks['room_send_to_all'] = {
  init: function() {
    this.appendValueInput("ROOM")
        .setCheck("Room")
        .appendField("room");
    this.appendValueInput("MESSAGE")
        .setCheck("Message")
        .appendField("send to all");
    this.setInputsInline(true);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#9013FE");
    this.setTooltip("Send message to all users in room");
  }
};

javascriptGenerator.forBlock['room_send_to_all'] = function(block, generator) {
  const room = generator.valueToCode(block, 'ROOM', Order.MEMBER) || 'room';
  const message = generator.valueToCode(block, 'MESSAGE', Order.ATOMIC) || 'message';
  return `${room}.sendToAll(${message});\n`;
};