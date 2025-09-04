export interface BlocklyProject {
  id: string;
  name: string;
  description?: string;
  status: 'active' | 'inactive' | 'checking';
  version?: string;
  lastModified: Date;
  blocks?: number;
  connections?: number;
  filePath?: string;
  workspace?: any; // Blockly workspace data
}

export interface BlocklyWorkspaceData {
  xml: string;
  json?: string;
  javascript?: string;
}

export interface ProjectExportOptions {
  format: 'xml' | 'json' | 'javascript' | 'typescript';
  includeComments?: boolean;
  minify?: boolean;
}

export interface AlephScriptConfig {
  serverUrl: string;
  autoReconnect: boolean;
  reconnectAttempts?: number;
  reconnectDelay?: number;
}

export type ConnectionStatus = 'connected' | 'disconnected' | 'connecting' | 'error' | 'reconnecting';
