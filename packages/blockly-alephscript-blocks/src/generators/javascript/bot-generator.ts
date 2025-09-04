/**
 * JavaScript generator for AlephScript Bot Block
 */

export function generateBotCode(block: any): string {
  const botName = block.getFieldValue('BOT_NAME');
  const serverUrl = block.getValueInput('SERVER_URL');
  const namespace = block.getValueInput('NAMESPACE');
  
  const code = `
// AlephScript Bot: ${botName}
const alephScriptBot = new AlephScriptClient('${botName}', {
  serverUrl: ${serverUrl || "'ws://localhost:3000'"},
  namespace: ${namespace || "'/alephscript'"}
});

// Connect to server
alephScriptBot.connect();

// Bot actions
${block.getChildren().map((child: any) => child.generateCode()).join('\\n')}
`;
  
  return code;
}

export default generateBotCode;
