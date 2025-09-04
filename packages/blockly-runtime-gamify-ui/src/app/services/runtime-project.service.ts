import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';

export interface RuntimeProject {
  id: string;
  metadata: {
    name: string;
    description?: string;
    version: string;
    createdAt: Date;
    modifiedAt: Date;
  };
  workspace: {
    xml: string;
    generatedCode: string;
  };
  execution: {
    status: 'idle' | 'executing' | 'paused' | 'error' | 'completed';
    startTime?: Date;
    endTime?: Date;
    logs: ExecutionLog[];
  };
}

export interface ExecutionLog {
  timestamp: Date;
  level: 'info' | 'warn' | 'error' | 'debug';
  message: string;
  source?: string;
  data?: any;
}

@Injectable({
  providedIn: 'root'
})
export class RuntimeProjectService {
  private currentProject$ = new BehaviorSubject<RuntimeProject | null>(null);
  private executionStatus$ = new BehaviorSubject<string>('Ready');
  private executionLogs$ = new BehaviorSubject<ExecutionLog[]>([]);
  private codeGenerated$ = new Subject<string>();

  // WebSocket connection for real-time execution
  private socket: any = null; // Will be initialized with Socket.IO

  constructor() {
    this.initializeWebSocket();
  }

  getCurrentProject(): Observable<RuntimeProject | null> {
    return this.currentProject$.asObservable();
  }

  getExecutionStatus(): Observable<string> {
    return this.executionStatus$.asObservable();
  }

  getExecutionLogs(): Observable<ExecutionLog[]> {
    return this.executionLogs$.asObservable();
  }

  getCodeGenerated(): Observable<string> {
    return this.codeGenerated$.asObservable();
  }

  loadProject(projectData: any): void {
    try {
      const project: RuntimeProject = {
        id: projectData.id || Date.now().toString(),
        metadata: {
          name: projectData.metadata?.name || 'Untitled Project',
          description: projectData.metadata?.description,
          version: projectData.metadata?.version || '1.0.0',
          createdAt: projectData.metadata?.createdAt || new Date(),
          modifiedAt: new Date()
        },
        workspace: {
          xml: projectData.workspace?.xml || '',
          generatedCode: projectData.workspace?.generatedCode || ''
        },
        execution: {
          status: 'idle',
          logs: []
        }
      };

      this.currentProject$.next(project);
      this.executionStatus$.next('Project Loaded');
      this.addLog('info', `Project "${project.metadata.name}" loaded successfully`);
      
    } catch (error) {
      console.error('Error loading project:', error);
      this.addLog('error', `Failed to load project: ${error}`);
    }
  }

  updateGeneratedCode(code: string): void {
    const currentProject = this.currentProject$.value;
    if (currentProject) {
      currentProject.workspace.generatedCode = code;
      currentProject.metadata.modifiedAt = new Date();
      this.currentProject$.next(currentProject);
      this.codeGenerated$.next(code);
      this.addLog('debug', `Generated code updated (${code.length} chars)`);
    }
  }

  executeProject(project: RuntimeProject): void {
    if (!project || project.execution.status === 'executing') {
      return;
    }

    try {
      this.updateExecutionStatus(project, 'executing');
      this.executionStatus$.next('Executing');
      this.addLog('info', `Starting execution of "${project.metadata.name}"`);

      // Simulate execution process
      this.simulateExecution(project);

    } catch (error) {
      console.error('Execution error:', error);
      this.updateExecutionStatus(project, 'error');
      this.addLog('error', `Execution failed: ${error}`);
    }
  }

  stopExecution(): void {
    const project = this.currentProject$.value;
    if (project && project.execution.status === 'executing') {
      this.updateExecutionStatus(project, 'idle');
      this.executionStatus$.next('Stopped');
      this.addLog('warn', 'Execution stopped by user');
    }
  }

  debugProject(project: RuntimeProject): void {
    if (!project) return;

    this.addLog('debug', `Debug mode activated for "${project.metadata.name}"`);
    this.addLog('debug', `Generated code length: ${project.workspace.generatedCode.length}`);
    this.addLog('debug', `Workspace XML length: ${project.workspace.xml.length}`);
    
    // Add more debug information
    this.analyzeProjectStructure(project);
  }

  clearLogs(): void {
    const project = this.currentProject$.value;
    if (project) {
      project.execution.logs = [];
      this.currentProject$.next(project);
    }
    this.executionLogs$.next([]);
    this.addLog('info', 'Execution logs cleared');
  }

  private initializeWebSocket(): void {
    // TODO: Initialize Socket.IO connection for real-time execution
    console.log('🔌 WebSocket connection will be initialized here');
  }

  private updateExecutionStatus(project: RuntimeProject, status: RuntimeProject['execution']['status']): void {
    project.execution.status = status;
    
    if (status === 'executing') {
      project.execution.startTime = new Date();
      project.execution.endTime = undefined;
    } else if (status === 'completed' || status === 'error') {
      project.execution.endTime = new Date();
    }

    this.currentProject$.next(project);
  }

  private addLog(level: ExecutionLog['level'], message: string, source?: string, data?: any): void {
    const log: ExecutionLog = {
      timestamp: new Date(),
      level,
      message,
      source,
      data
    };

    const project = this.currentProject$.value;
    if (project) {
      project.execution.logs.push(log);
      this.currentProject$.next(project);
    }

    // Also emit to logs stream
    const currentLogs = this.executionLogs$.value;
    this.executionLogs$.next([...currentLogs, log]);
  }

  private simulateExecution(project: RuntimeProject): void {
    // Simulate execution steps
    setTimeout(() => {
      this.addLog('info', 'Initializing runtime environment...');
    }, 500);

    setTimeout(() => {
      this.addLog('info', 'Loading AlephScript blocks...');
    }, 1000);

    setTimeout(() => {
      this.addLog('info', 'Parsing generated code...');
    }, 1500);

    setTimeout(() => {
      this.addLog('info', 'Establishing connections...');
    }, 2000);

    setTimeout(() => {
      this.addLog('info', 'Execution completed successfully');
      this.updateExecutionStatus(project, 'completed');
      this.executionStatus$.next('Completed');
    }, 3000);
  }

  private analyzeProjectStructure(project: RuntimeProject): void {
    const { workspace } = project;
    
    if (workspace.xml) {
      const blockCount = (workspace.xml.match(/<block/g) || []).length;
      this.addLog('debug', `Project contains ${blockCount} blocks`);
      
      // Analyze block types
      const botBlocks = (workspace.xml.match(/type="bot_/g) || []).length;
      const channelBlocks = (workspace.xml.match(/type="channel_/g) || []).length;
      const messageBlocks = (workspace.xml.match(/type="message_/g) || []).length;
      
      if (botBlocks > 0) this.addLog('debug', `Bot blocks: ${botBlocks}`);
      if (channelBlocks > 0) this.addLog('debug', `Channel blocks: ${channelBlocks}`);
      if (messageBlocks > 0) this.addLog('debug', `Message blocks: ${messageBlocks}`);
    }

    if (workspace.generatedCode) {
      const lines = workspace.generatedCode.split('\n').length;
      this.addLog('debug', `Generated code: ${lines} lines`);
    }
  }
}
