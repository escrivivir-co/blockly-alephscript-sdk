/**
 * AlephScript Blockly Toolbox Definition
 */

export const ALEPHSCRIPT_TOOLBOX = {
  "kind": "categoryToolbox",
  "contents": [
    {
      "kind": "category",
      "name": "AlephScript Bot",
      "colour": 230,
      "contents": [
        {
          "kind": "block",
          "type": "alephscript_bot"
        }
      ]
    },
    {
      "kind": "category", 
      "name": "Messaging",
      "colour": 160,
      "contents": [
        {
          "kind": "block",
          "type": "alephscript_message"
        }
      ]
    },
    {
      "kind": "category",
      "name": "Channels",
      "colour": 90,
      "contents": [
        {
          "kind": "block",
          "type": "alephscript_channel"
        }
      ]
    },
    {
      "kind": "category",
      "name": "Orchestration", 
      "colour": 120,
      "contents": [
        {
          "kind": "block",
          "type": "alephscript_orchestrator"
        }
      ]
    },
    {
      "kind": "category",
      "name": "Rooms",
      "colour": 280, 
      "contents": [
        {
          "kind": "block",
          "type": "alephscript_room"
        }
      ]
    },
    {
      "kind": "category",
      "name": "Formatting",
      "colour": 60,
      "contents": [
        {
          "kind": "block", 
          "type": "alephscript_format"
        }
      ]
    }
  ]
};

export default ALEPHSCRIPT_TOOLBOX;
