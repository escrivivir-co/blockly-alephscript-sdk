import { Injectable } from '@angular/core';
import * as Blockly from 'blockly';
import { javascriptGenerator } from 'blockly/javascript';

@Injectable({
  providedIn: 'root'
})
export class AlephScriptBlocksService {
  private blocksLoaded = false;
  private customToolbox: any = null;

  constructor() {}

  async initializeAlephScriptBlocks(): Promise<void> {
    if (this.blocksLoaded) {
      return;
    }

    try {
      console.log('🔧 Loading AlephScript blocks...');
      
      // Register custom AlephScript blocks
      this.registerBotBlocks();
      this.registerChannelBlocks(); 
      this.registerMessageBlocks();
      this.registerRoomBlocks();
      this.registerOrchestratorBlocks();
      this.registerFormatBlocks();
      
      // Create custom toolbox
      this.createAlephScriptToolbox();
      
      this.blocksLoaded = true;
      console.log('✅ AlephScript blocks loaded successfully');
      
    } catch (error) {
      console.error('❌ Error loading AlephScript blocks:', error);
      throw error;
    }
  }

  getToolbox(): any {
    return this.customToolbox || this.getDefaultToolbox();
  }

  isBlocksLoaded(): boolean {
    return this.blocksLoaded;
  }

  private registerBotBlocks(): void {
    // Bot Create Block
    Blockly.Blocks['bot_create'] = {
      init: function() {
        this.appendDummyInput()
          .appendField('create bot')
          .appendField(new Blockly.FieldTextInput('MyBot'), 'BOT_NAME');
        this.appendValueInput('TOKEN')
          .setCheck('String')
          .appendField('with token');
        this.setOutput(true, 'Bot');
        this.setColour(230);
        this.setTooltip('Create a new bot instance');
        this.setHelpUrl('');
      }
    };

    // Bot Connect Block
    Blockly.Blocks['bot_connect'] = {
      init: function() {
        this.appendValueInput('BOT')
          .setCheck('Bot')
          .appendField('connect bot');
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(230);
        this.setTooltip('Connect bot to AlephScript network');
        this.setHelpUrl('');
      }
    };

    // JavaScript generators for bot blocks
    javascriptGenerator.forBlock['bot_create'] = function(block: any) {
      const botName = block.getFieldValue('BOT_NAME');
      const token = javascriptGenerator.valueToCode(block, 'TOKEN', 0);
      const code = `AlephScript.createBot('${botName}', ${token})`;
      return [code, 3];
    };

    javascriptGenerator.forBlock['bot_connect'] = function(block: any) {
      const bot = javascriptGenerator.valueToCode(block, 'BOT', 0);
      const code = `${bot}.connect();\n`;
      return code;
    };
  }

  private registerChannelBlocks(): void {
    // Channel Create Block
    Blockly.Blocks['channel_create'] = {
      init: function() {
        this.appendDummyInput()
          .appendField('create channel')
          .appendField(new Blockly.FieldTextInput('general'), 'CHANNEL_NAME');
        this.setOutput(true, 'Channel');
        this.setColour(160);
        this.setTooltip('Create a new channel');
        this.setHelpUrl('');
      }
    };

    // Channel Join Block
    Blockly.Blocks['channel_join'] = {
      init: function() {
        this.appendValueInput('BOT')
          .setCheck('Bot')
          .appendField('bot');
        this.appendValueInput('CHANNEL')
          .setCheck('Channel')
          .appendField('join channel');
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(160);
        this.setTooltip('Bot joins a channel');
        this.setHelpUrl('');
      }
    };

    // JavaScript generators for channel blocks
    javascriptGenerator.forBlock['channel_create'] = function(block: any) {
      const channelName = block.getFieldValue('CHANNEL_NAME');
      const code = `AlephScript.createChannel('${channelName}')`;
      return [code, 3];
    };

    javascriptGenerator.forBlock['channel_join'] = function(block: any) {
      const bot = javascriptGenerator.valueToCode(block, 'BOT', 0);
      const channel = javascriptGenerator.valueToCode(block, 'CHANNEL', 0);
      const code = `${bot}.joinChannel(${channel});\n`;
      return code;
    };
  }

  private registerMessageBlocks(): void {
    // Message Send Block
    Blockly.Blocks['message_send'] = {
      init: function() {
        this.appendValueInput('BOT')
          .setCheck('Bot')
          .appendField('bot');
        this.appendValueInput('MESSAGE')
          .setCheck('String')
          .appendField('send message');
        this.appendValueInput('CHANNEL')
          .setCheck('Channel')
          .appendField('to channel');
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(290);
        this.setTooltip('Send a message to a channel');
        this.setHelpUrl('');
      }
    };

    // JavaScript generators for message blocks
    javascriptGenerator.forBlock['message_send'] = function(block: any) {
      const bot = javascriptGenerator.valueToCode(block, 'BOT', 0);
      const message = javascriptGenerator.valueToCode(block, 'MESSAGE', 0);
      const channel = javascriptGenerator.valueToCode(block, 'CHANNEL', 0);
      const code = `${bot}.sendMessage(${message}, ${channel});\n`;
      return code;
    };
  }

  private registerRoomBlocks(): void {
    // Room Create Block
    Blockly.Blocks['room_create'] = {
      init: function() {
        this.appendDummyInput()
          .appendField('create room')
          .appendField(new Blockly.FieldTextInput('main'), 'ROOM_NAME');
        this.setOutput(true, 'Room');
        this.setColour(120);
        this.setTooltip('Create a new room');
        this.setHelpUrl('');
      }
    };

    // JavaScript generator for room blocks
    javascriptGenerator.forBlock['room_create'] = function(block: any) {
      const roomName = block.getFieldValue('ROOM_NAME');
      const code = `AlephScript.createRoom('${roomName}')`;
      return [code, 3];
    };
  }

  private registerOrchestratorBlocks(): void {
    // Orchestrator Create Block
    Blockly.Blocks['orchestrator_create'] = {
      init: function() {
        this.appendDummyInput()
          .appendField('create orchestrator')
          .appendField(new Blockly.FieldTextInput('MainOrchestrator'), 'ORCHESTRATOR_NAME');
        this.setOutput(true, 'Orchestrator');
        this.setColour(65);
        this.setTooltip('Create a new orchestrator');
        this.setHelpUrl('');
      }
    };

    // JavaScript generator for orchestrator blocks
    javascriptGenerator.forBlock['orchestrator_create'] = function(block: any) {
      const orchestratorName = block.getFieldValue('ORCHESTRATOR_NAME');
      const code = `AlephScript.createOrchestrator('${orchestratorName}')`;
      return [code, 3];
    };
  }

  private registerFormatBlocks(): void {
    // Format Text Block
    Blockly.Blocks['format_text'] = {
      init: function() {
        this.appendValueInput('TEXT')
          .setCheck('String')
          .appendField('format text');
        this.appendDummyInput()
          .appendField('style')
          .appendField(new Blockly.FieldDropdown([
            ['bold', 'BOLD'],
            ['italic', 'ITALIC'],
            ['code', 'CODE'],
            ['underline', 'UNDERLINE']
          ]), 'STYLE');
        this.setOutput(true, 'String');
        this.setColour(0);
        this.setTooltip('Format text with style');
        this.setHelpUrl('');
      }
    };

    // JavaScript generator for format blocks
    javascriptGenerator.forBlock['format_text'] = function(block: any) {
      const text = javascriptGenerator.valueToCode(block, 'TEXT', 0);
      const style = block.getFieldValue('STYLE');
      let code = '';
      
      switch (style) {
        case 'BOLD':
          code = `AlephScript.formatText(${text}, 'bold')`;
          break;
        case 'ITALIC':
          code = `AlephScript.formatText(${text}, 'italic')`;
          break;
        case 'CODE':
          code = `AlephScript.formatText(${text}, 'code')`;
          break;
        case 'UNDERLINE':
          code = `AlephScript.formatText(${text}, 'underline')`;
          break;
        default:
          code = text;
      }
      
      return [code, 3];
    };
  }

  private createAlephScriptToolbox(): void {
    this.customToolbox = {
      kind: 'categoryToolbox',
      contents: [
        {
          kind: 'category',
          name: 'Bots',
          colour: '230',
          contents: [
            { kind: 'block', type: 'bot_create' },
            { kind: 'block', type: 'bot_connect' }
          ]
        },
        {
          kind: 'category',
          name: 'Channels',
          colour: '160',
          contents: [
            { kind: 'block', type: 'channel_create' },
            { kind: 'block', type: 'channel_join' }
          ]
        },
        {
          kind: 'category',
          name: 'Messages',
          colour: '290',
          contents: [
            { kind: 'block', type: 'message_send' },
            { kind: 'block', type: 'message_listen' }
          ]
        },
        {
          kind: 'category',
          name: 'Rooms',
          colour: '120',
          contents: [
            { kind: 'block', type: 'room_create' }
          ]
        },
        {
          kind: 'category',
          name: 'Orchestrator',
          colour: '65',
          contents: [
            { kind: 'block', type: 'orchestrator_create' }
          ]
        },
        {
          kind: 'category',
          name: 'Format',
          colour: '0',
          contents: [
            { kind: 'block', type: 'format_text' }
          ]
        },
        {
          kind: 'category',
          name: 'Logic',
          colour: '210',
          contents: [
            { kind: 'block', type: 'controls_if' },
            { kind: 'block', type: 'logic_compare' },
            { kind: 'block', type: 'logic_operation' },
            { kind: 'block', type: 'logic_negate' },
            { kind: 'block', type: 'logic_boolean' }
          ]
        },
        {
          kind: 'category',
          name: 'Text',
          colour: '160',
          contents: [
            { kind: 'block', type: 'text' },
            { kind: 'block', type: 'text_join' },
            { kind: 'block', type: 'text_append' },
            { kind: 'block', type: 'text_length' }
          ]
        },
        {
          kind: 'category',
          name: 'Variables',
          colour: '330',
          custom: 'VARIABLE'
        }
      ]
    };
  }

  private getDefaultToolbox(): any {
    return {
      kind: 'categoryToolbox',
      contents: [
        {
          kind: 'category',
          name: 'Logic',
          colour: '210',
          contents: [
            { kind: 'block', type: 'controls_if' },
            { kind: 'block', type: 'logic_compare' },
            { kind: 'block', type: 'logic_operation' }
          ]
        },
        {
          kind: 'category',
          name: 'Text',
          colour: '160',
          contents: [
            { kind: 'block', type: 'text' },
            { kind: 'block', type: 'text_join' }
          ]
        }
      ]
    };
  }
}
