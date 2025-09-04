import { Component, OnInit, OnDestroy, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DebuggerService, DebugSession, DebugBreakpoint } from './debugger.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-debug-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="debug-panel" *ngIf="showPanel">
      <!-- Debug Toolbar -->
      <div class="debug-toolbar">
        <div class="debug-controls">
          <button 
            class="debug-btn debug-btn-play"
            [class.active]="session.isDebugging"
            (click)="startDebugging()"
            [disabled]="session.isDebugging"
            title="Start Debugging (F5)">
            ▶️
          </button>
          
          <button 
            class="debug-btn debug-btn-stop"
            (click)="stopDebugging()"
            [disabled]="!session.isDebugging"
            title="Stop Debugging (Shift+F5)">
            ⏹️
          </button>
          
          <div class="debug-separator"></div>
          
          <button 
            class="debug-btn debug-btn-continue"
            (click)="continue()"
            [disabled]="!session.isPaused"
            title="Continue (F5)">
            ⏯️
          </button>
          
          <button 
            class="debug-btn debug-btn-step-over"
            (click)="stepOver()"
            [disabled]="!session.isPaused"
            title="Step Over (F10)">
            ⤴️
          </button>
          
          <button 
            class="debug-btn debug-btn-step-into"
            (click)="stepInto()"
            [disabled]="!session.isPaused"
            title="Step Into (F11)">
            ⬇️
          </button>
          
          <button 
            class="debug-btn debug-btn-step-out"
            (click)="stepOut()"
            [disabled]="!session.isPaused"
            title="Step Out (Shift+F11)">
            ⬆️
          </button>
          
          <div class="debug-separator"></div>
          
          <button 
            class="debug-btn debug-btn-pause"
            (click)="pause()"
            [disabled]="!session.isDebugging || session.isPaused"
            title="Pause">
            ⏸️
          </button>
        </div>
        
        <div class="debug-status">
          <span class="status-indicator" 
                [class.debugging]="session.isDebugging"
                [class.paused]="session.isPaused">
            {{ getStatusText() }}
          </span>
        </div>
      </div>

      <!-- Debug Tabs -->
      <div class="debug-tabs">
        <button 
          class="debug-tab" 
          [class.active]="activeTab === 'variables'"
          (click)="activeTab = 'variables'">
          Variables
        </button>
        <button 
          class="debug-tab" 
          [class.active]="activeTab === 'callstack'"
          (click)="activeTab = 'callstack'">
          Call Stack
        </button>
        <button 
          class="debug-tab" 
          [class.active]="activeTab === 'breakpoints'"
          (click)="activeTab = 'breakpoints'">
          Breakpoints
        </button>
        <button 
          class="debug-tab" 
          [class.active]="activeTab === 'console'"
          (click)="activeTab = 'console'">
          Debug Console
        </button>
      </div>

      <!-- Debug Content -->
      <div class="debug-content">
        <!-- Variables Tab -->
        <div class="debug-tab-content" *ngIf="activeTab === 'variables'">
          <div class="variables-list">
            <div class="variable-item" *ngFor="let variable of getVariablesArray()">
              <span class="variable-name">{{ variable.name }}</span>
              <span class="variable-value">{{ formatValue(variable.value) }}</span>
            </div>
            <div class="empty-state" *ngIf="getVariablesArray().length === 0">
              No variables available
            </div>
          </div>
        </div>

        <!-- Call Stack Tab -->
        <div class="debug-tab-content" *ngIf="activeTab === 'callstack'">
          <div class="callstack-list">
            <div class="callstack-item" *ngFor="let frame of session.callStack; index as i">
              <span class="frame-index">{{ i + 1 }}</span>
              <span class="frame-name">{{ frame }}</span>
            </div>
            <div class="empty-state" *ngIf="session.callStack.length === 0">
              No call stack available
            </div>
          </div>
        </div>

        <!-- Breakpoints Tab -->
        <div class="debug-tab-content" *ngIf="activeTab === 'breakpoints'">
          <div class="breakpoints-header">
            <input 
              type="number" 
              [(ngModel)]="newBreakpointLine" 
              placeholder="Line number"
              class="breakpoint-input">
            <input 
              type="text" 
              [(ngModel)]="newBreakpointCondition" 
              placeholder="Condition (optional)"
              class="breakpoint-input">
            <button 
              class="debug-btn debug-btn-small"
              (click)="addBreakpoint()"
              [disabled]="!newBreakpointLine">
              Add
            </button>
          </div>
          
          <div class="breakpoints-list">
            <div class="breakpoint-item" *ngFor="let bp of session.breakpoints">
              <input 
                type="checkbox" 
                [checked]="bp.enabled"
                (change)="toggleBreakpoint(bp.line)"
                class="breakpoint-checkbox">
              <span class="breakpoint-line">Line {{ bp.line }}</span>
              <span class="breakpoint-condition" *ngIf="bp.condition">
                Condition: {{ bp.condition }}
              </span>
              <button 
                class="debug-btn debug-btn-small debug-btn-danger"
                (click)="removeBreakpoint(bp.line)">
                ✕
              </button>
            </div>
            <div class="empty-state" *ngIf="session.breakpoints.length === 0">
              No breakpoints set
            </div>
          </div>
        </div>

        <!-- Debug Console Tab -->
        <div class="debug-tab-content" *ngIf="activeTab === 'console'">
          <div class="debug-console">
            <div class="console-output" #consoleOutput>
              <div class="console-line" *ngFor="let line of consoleLines">
                <span class="console-timestamp">{{ line.timestamp | date:'HH:mm:ss.SSS' }}</span>
                <span class="console-level" [class]="'level-' + line.level">{{ line.level }}</span>
                <span class="console-message">{{ line.message }}</span>
              </div>
            </div>
            <div class="console-input">
              <input 
                type="text" 
                [(ngModel)]="consoleCommand"
                (keyup.enter)="executeConsoleCommand()"
                placeholder="Evaluate expression..."
                class="console-command-input">
              <button 
                class="debug-btn debug-btn-small"
                (click)="executeConsoleCommand()">
                ▶
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./debug-panel.component.css']
})
export class DebugPanelComponent implements OnInit, OnDestroy {
  @Input() showPanel = false;
  @Input() code = '';
  @Output() breakpointToggled = new EventEmitter<number>();

  session: DebugSession = {
    isDebugging: false,
    isPaused: false,
    callStack: [],
    variables: new Map(),
    breakpoints: []
  };

  activeTab = 'variables';
  newBreakpointLine?: number;
  newBreakpointCondition = '';
  consoleCommand = '';
  consoleLines: Array<{timestamp: Date, level: string, message: string}> = [];

  private subscriptions: Subscription[] = [];

  constructor(private debuggerService: DebuggerService) {}

  ngOnInit(): void {
    this.subscriptions.push(
      this.debuggerService.session$.subscribe(session => {
        this.session = session;
      })
    );

    this.subscriptions.push(
      this.debuggerService.events$.subscribe(event => {
        this.handleDebugEvent(event);
      })
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  startDebugging(): void {
    this.debuggerService.startDebugging(this.code);
    this.addConsoleMessage('info', 'Debug session started');
  }

  stopDebugging(): void {
    this.debuggerService.stopDebugging();
    this.addConsoleMessage('info', 'Debug session stopped');
  }

  continue(): void {
    this.debuggerService.continue();
  }

  stepOver(): void {
    this.debuggerService.stepOver();
  }

  stepInto(): void {
    this.debuggerService.stepInto();
  }

  stepOut(): void {
    this.debuggerService.stepOut();
  }

  pause(): void {
    this.debuggerService.pause();
  }

  addBreakpoint(): void {
    if (this.newBreakpointLine) {
      this.debuggerService.setBreakpoint(this.newBreakpointLine, this.newBreakpointCondition || undefined);
      this.breakpointToggled.emit(this.newBreakpointLine);
      this.newBreakpointLine = undefined;
      this.newBreakpointCondition = '';
    }
  }

  removeBreakpoint(line: number): void {
    this.debuggerService.removeBreakpoint(line);
    this.breakpointToggled.emit(line);
  }

  toggleBreakpoint(line: number): void {
    this.debuggerService.toggleBreakpoint(line);
    this.breakpointToggled.emit(line);
  }

  getStatusText(): string {
    if (!this.session.isDebugging) return 'Ready';
    if (this.session.isPaused) return 'Paused';
    return 'Running';
  }

  getVariablesArray(): Array<{name: string, value: any}> {
    const variables: Array<{name: string, value: any}> = [];
    this.session.variables.forEach((value, name) => {
      variables.push({ name, value });
    });
    return variables;
  }

  formatValue(value: any): string {
    if (value === null) return 'null';
    if (value === undefined) return 'undefined';
    if (typeof value === 'string') return `"${value}"`;
    if (typeof value === 'object') {
      try {
        return JSON.stringify(value, null, 1);
      } catch {
        return '[Object]';
      }
    }
    return String(value);
  }

  executeConsoleCommand(): void {
    if (this.consoleCommand.trim()) {
      this.addConsoleMessage('command', `> ${this.consoleCommand}`);
      
      try {
        // Simple evaluation - in a real debugger this would use the current scope
        const result = eval(this.consoleCommand);
        this.addConsoleMessage('result', this.formatValue(result));
      } catch (error: any) {
        this.addConsoleMessage('error', error.message);
      }
      
      this.consoleCommand = '';
    }
  }

  private addConsoleMessage(level: string, message: string): void {
    this.consoleLines.push({
      timestamp: new Date(),
      level,
      message
    });
    
    // Keep only last 100 messages
    if (this.consoleLines.length > 100) {
      this.consoleLines = this.consoleLines.slice(-100);
    }
  }

  private handleDebugEvent(event: any): void {
    switch (event.type) {
      case 'breakpoint':
        if (event.data?.action === 'start') {
          this.addConsoleMessage('info', 'Debugger attached');
        } else {
          this.addConsoleMessage('warn', `Breakpoint hit at line ${event.data?.line || 'unknown'}`);
        }
        break;
      case 'step':
        this.addConsoleMessage('info', `Step ${event.data?.type} executed`);
        break;
      case 'continue':
        this.addConsoleMessage('info', 'Execution continued');
        break;
      case 'pause':
        this.addConsoleMessage('warn', 'Execution paused');
        break;
      case 'stop':
        this.addConsoleMessage('info', 'Debugger detached');
        break;
    }
  }
}