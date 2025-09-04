import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

export interface DebugBreakpoint {
  line: number;
  enabled: boolean;
  condition?: string;
  logMessage?: string;
}

export interface DebugSession {
  isDebugging: boolean;
  isPaused: boolean;
  currentLine?: number;
  callStack: string[];
  variables: Map<string, any>;
  breakpoints: DebugBreakpoint[];
}

export interface DebugEvent {
  type: 'breakpoint' | 'step' | 'continue' | 'pause' | 'stop';
  data?: any;
}

@Injectable({
  providedIn: 'root'
})
export class DebuggerService {
  private sessionSubject = new BehaviorSubject<DebugSession>({
    isDebugging: false,
    isPaused: false,
    callStack: [],
    variables: new Map(),
    breakpoints: []
  });

  private eventsSubject = new Subject<DebugEvent>();
  
  public session$ = this.sessionSubject.asObservable();
  public events$ = this.eventsSubject.asObservable();
  
  private originalConsole = {
    log: console.log,
    error: console.error,
    warn: console.warn,
    info: console.info
  };

  private debugCode: string = '';
  private executionContext: any = {};

  setBreakpoint(line: number, condition?: string): void {
    const session = this.sessionSubject.value;
    const existingIndex = session.breakpoints.findIndex(bp => bp.line === line);
    
    if (existingIndex >= 0) {
      session.breakpoints[existingIndex] = { line, enabled: true, condition };
    } else {
      session.breakpoints.push({ line, enabled: true, condition });
    }
    
    this.sessionSubject.next({ ...session });
  }

  removeBreakpoint(line: number): void {
    const session = this.sessionSubject.value;
    session.breakpoints = session.breakpoints.filter(bp => bp.line !== line);
    this.sessionSubject.next({ ...session });
  }

  toggleBreakpoint(line: number): void {
    const session = this.sessionSubject.value;
    const breakpoint = session.breakpoints.find(bp => bp.line === line);
    
    if (breakpoint) {
      breakpoint.enabled = !breakpoint.enabled;
    } else {
      this.setBreakpoint(line);
    }
    
    this.sessionSubject.next({ ...session });
  }

  startDebugging(code: string): void {
    const session = this.sessionSubject.value;
    session.isDebugging = true;
    session.isPaused = false;
    session.callStack = [];
    session.variables.clear();
    
    this.debugCode = code;
    this.instrumentCode();
    
    this.sessionSubject.next({ ...session });
    this.eventsSubject.next({ type: 'breakpoint', data: { action: 'start' } });
  }

  stopDebugging(): void {
    const session = this.sessionSubject.value;
    session.isDebugging = false;
    session.isPaused = false;
    session.currentLine = undefined;
    session.callStack = [];
    session.variables.clear();
    
    this.sessionSubject.next({ ...session });
    this.eventsSubject.next({ type: 'stop' });
  }

  continue(): void {
    const session = this.sessionSubject.value;
    if (session.isPaused) {
      session.isPaused = false;
      this.sessionSubject.next({ ...session });
      this.eventsSubject.next({ type: 'continue' });
    }
  }

  stepOver(): void {
    const session = this.sessionSubject.value;
    if (session.isPaused) {
      this.eventsSubject.next({ type: 'step', data: { type: 'over' } });
    }
  }

  stepInto(): void {
    const session = this.sessionSubject.value;
    if (session.isPaused) {
      this.eventsSubject.next({ type: 'step', data: { type: 'into' } });
    }
  }

  stepOut(): void {
    const session = this.sessionSubject.value;
    if (session.isPaused) {
      this.eventsSubject.next({ type: 'step', data: { type: 'out' } });
    }
  }

  pause(): void {
    const session = this.sessionSubject.value;
    if (session.isDebugging && !session.isPaused) {
      session.isPaused = true;
      this.sessionSubject.next({ ...session });
      this.eventsSubject.next({ type: 'pause' });
    }
  }

  private instrumentCode(): void {
    // Add debugging instrumentation to code
    // This would add debugger statements at breakpoint lines
    const lines = this.debugCode.split('\n');
    const session = this.sessionSubject.value;
    
    let instrumentedCode = '';
    
    lines.forEach((line, index) => {
      const lineNumber = index + 1;
      const breakpoint = session.breakpoints.find(bp => bp.line === lineNumber && bp.enabled);
      
      if (breakpoint) {
        if (breakpoint.condition) {
          instrumentedCode += `if (${breakpoint.condition}) { debugger; }\n`;
        } else {
          instrumentedCode += `debugger; // Breakpoint at line ${lineNumber}\n`;
        }
      }
      
      instrumentedCode += line + '\n';
    });
    
    this.debugCode = instrumentedCode;
  }

  executeWithDebugger(): Promise<any> {
    return new Promise((resolve, reject) => {
      try {
        // Create a sandboxed execution environment
        const debuggerScope = {
          console: {
            log: (...args: any[]) => {
              this.originalConsole.log('[DEBUG]', ...args);
            },
            error: (...args: any[]) => {
              this.originalConsole.error('[DEBUG ERROR]', ...args);
            },
            warn: (...args: any[]) => {
              this.originalConsole.warn('[DEBUG WARN]', ...args);
            },
            info: (...args: any[]) => {
              this.originalConsole.info('[DEBUG INFO]', ...args);
            }
          },
          // Add Socket.IO support for debugging
          io: (url: string, options?: any) => {
            this.originalConsole.log('[DEBUG] Socket.IO connection created to:', url);
            return {
              emit: (event: string, data: any) => {
                this.originalConsole.log('[DEBUG] Socket emit:', event, data);
              },
              on: (event: string, callback: Function) => {
                this.originalConsole.log('[DEBUG] Socket listener added for:', event);
                // Simulate some events for testing
                if (event === 'connect') {
                  setTimeout(() => callback(), 100);
                }
              },
              disconnect: () => {
                this.originalConsole.log('[DEBUG] Socket disconnected');
              }
            };
          },
          // Add debugging utilities
          __debugger: {
            setVariable: (name: string, value: any) => {
              const session = this.sessionSubject.value;
              session.variables.set(name, value);
              this.sessionSubject.next({ ...session });
            },
            getVariable: (name: string) => {
              return this.sessionSubject.value.variables.get(name);
            },
            pause: () => this.pause(),
            continue: () => this.continue()
          }
        };

        // Execute the instrumented code
        const func = new Function(
          'console', 'io', '__debugger',
          this.debugCode
        );

        const result = func.call(
          null,
          debuggerScope.console,
          debuggerScope.io,
          debuggerScope.__debugger
        );

        resolve(result);
      } catch (error) {
        reject(error);
      }
    });
  }

  getVariables(): Map<string, any> {
    return this.sessionSubject.value.variables;
  }

  getCallStack(): string[] {
    return this.sessionSubject.value.callStack;
  }

  isBreakpointAtLine(line: number): boolean {
    const session = this.sessionSubject.value;
    return session.breakpoints.some(bp => bp.line === line && bp.enabled);
  }
}