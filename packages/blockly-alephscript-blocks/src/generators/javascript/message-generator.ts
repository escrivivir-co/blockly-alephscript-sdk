/**
 * JavaScript generator for AlephScript Message Block
 */

export function generateMessageCode(block: any): string {
  const channel = block.getFieldValue('CHANNEL');
  const message = block.getValueInput('MESSAGE') || "'Hello AlephScript'";
  const room = block.getValueInput('ROOM') || "'default'";
  
  const channelMap = {
    'APP': 'appChannel',
    'SYS': 'sysChannel', 
    'UI': 'uiChannel'
  };
  
  const code = `
// Send message to ${channel} channel
alephScriptBot.${channelMap[channel as keyof typeof channelMap] || 'appChannel'}.send({
  room: ${room},
  message: ${message},
  timestamp: Date.now()
});
`;
  
  return code;
}

// Placeholder generators for other blocks
export function generateChannelCode(block: any): string {
  return '// Channel block - TODO\n';
}

export function generateOrchestratorCode(block: any): string {
  return '// Orchestrator block - TODO\n';
}

export function generateRoomCode(block: any): string {
  return '// Room block - TODO\n';
}

export function generateFormatCode(block: any): string {
  return '// Format block - TODO\n';
}

export default {
  generateMessageCode,
  generateChannelCode,
  generateOrchestratorCode,
  generateRoomCode,
  generateFormatCode
};
