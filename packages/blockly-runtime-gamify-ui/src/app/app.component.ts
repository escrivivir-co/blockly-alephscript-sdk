import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import { BlocklyRuntimeWorkspaceComponent } from './components/blockly-runtime-workspace/blockly-runtime-workspace.component';
import { RuntimeControlsComponent } from './components/runtime-controls/runtime-controls.component';
import { ExecutionMonitorComponent } from './components/execution-monitor/execution-monitor.component';
import { RuntimeProjectService } from './services/runtime-project.service';
import { NavigationService, AppView } from './services/navigation.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    BlocklyRuntimeWorkspaceComponent,
    RuntimeControlsComponent,
    ExecutionMonitorComponent
  ],
  template: `
    <div class="app-container">
      <mat-toolbar color="primary">
        <mat-icon>play_circle</mat-icon>
        <span>Blockly AlephScript Runtime</span>
        <span class="toolbar-spacer"></span>
        
        <button mat-icon-button (click)="toggleExecutionMonitor()">
          <mat-icon>{{ showMonitor ? 'visibility_off' : 'visibility' }}</mat-icon>
        </button>
        
        <button mat-icon-button (click)="openSettings()">
          <mat-icon>settings</mat-icon>
        </button>
      </mat-toolbar>
      
      <main class="main-content">
        <div class="runtime-layout">
          <!-- Runtime Workspace -->
          <div class="workspace-section" [class.with-monitor]="showMonitor">
            <app-blockly-runtime-workspace
              [projectData]="currentProject"
              (codeGenerated)="onCodeGenerated($event)"
              (executionStarted)="onExecutionStarted()"
              (executionStopped)="onExecutionStopped()">
            </app-blockly-runtime-workspace>
          </div>
          
          <!-- Runtime Controls -->
          <div class="controls-section">
            <app-runtime-controls
              [isExecuting]="isExecuting"
              [currentProject]="currentProject"
              (executeProject)="executeProject()"
              (stopExecution)="stopExecution()"
              (loadProject)="loadProject($event)"
              (debugProject)="debugProject()">
            </app-runtime-controls>
          </div>
          
          <!-- Execution Monitor (collapsible) -->
          <div class="monitor-section" *ngIf="showMonitor" [@slideInOut]>
            <app-execution-monitor
              [executionLogs]="executionLogs"
              [isExecuting]="isExecuting"
              (clearLogs)="clearExecutionLogs()">
            </app-execution-monitor>
          </div>
        </div>
      </main>

      <!-- Status Bar -->
      <div class="status-bar">
        <span>Status: {{ executionStatus }}</span>
        <span *ngIf="currentProject">Project: {{ currentProject.metadata?.name }}</span>
        <span>Runtime Version: {{ runtimeVersion }}</span>
      </div>
    </div>
  `,
  styles: [`
    .app-container {
      display: flex;
      flex-direction: column;
      height: 100vh;
      overflow: hidden;
    }

    .toolbar-spacer {
      flex: 1 1 auto;
    }

    .main-content {
      flex: 1;
      overflow: hidden;
    }

    .runtime-layout {
      display: grid;
      grid-template-columns: 1fr 300px;
      grid-template-rows: 1fr;
      height: 100%;
      gap: 8px;
      padding: 8px;
    }

    .runtime-layout.with-monitor {
      grid-template-columns: 1fr 300px 350px;
    }

    .workspace-section {
      background: #f5f5f5;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .controls-section {
      background: #fff;
      border-radius: 8px;
      padding: 16px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      overflow-y: auto;
    }

    .monitor-section {
      background: #1e1e1e;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .status-bar {
      display: flex;
      gap: 20px;
      padding: 8px 16px;
      background-color: #f5f5f5;
      border-top: 1px solid #ddd;
      font-size: 12px;
      color: #666;
      flex-shrink: 0;
    }

    @media (max-width: 1200px) {
      .runtime-layout {
        grid-template-columns: 1fr;
        grid-template-rows: 1fr auto auto;
      }

      .runtime-layout.with-monitor {
        grid-template-rows: 1fr auto 300px;
      }

      .controls-section {
        max-height: 200px;
      }
    }
  `],
  animations: [
    // Add slide in/out animation for monitor
  ]
})
export class AppComponent implements OnInit, OnDestroy {
  currentProject: any = null;
  isExecuting = false;
  showMonitor = false;
  executionStatus = 'Ready';
  executionLogs: any[] = [];
  runtimeVersion = '0.1.0';

  private destroy$ = new Subject<void>();

  constructor(
    private runtimeProjectService: RuntimeProjectService,
    private navigationService: NavigationService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.subscribeToRuntimeState();
    this.initializeRuntime();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private subscribeToRuntimeState(): void {
    this.runtimeProjectService.getCurrentProject()
      .pipe(takeUntil(this.destroy$))
      .subscribe((project: any) => {
        this.currentProject = project;
        this.cdr.markForCheck();
      });

    this.runtimeProjectService.getExecutionStatus()
      .pipe(takeUntil(this.destroy$))
      .subscribe((status: any) => {
        this.executionStatus = status;
        this.isExecuting = status === 'executing';
        this.cdr.markForCheck();
      });

    this.runtimeProjectService.getExecutionLogs()
      .pipe(takeUntil(this.destroy$))
      .subscribe((logs: any) => {
        this.executionLogs = logs;
        this.cdr.markForCheck();
      });
  }

  private initializeRuntime(): void {
    console.log('🚀 Blockly AlephScript Runtime initialized');
    this.loadDefaultProject();
  }

  private loadDefaultProject(): void {
    // Load a default project or the last opened project
    const savedProject = localStorage.getItem('last-runtime-project');
    if (savedProject) {
      try {
        const project = JSON.parse(savedProject);
        this.runtimeProjectService.loadProject(project);
      } catch (error) {
        console.error('Error loading saved project:', error);
      }
    }
  }

  onCodeGenerated(code: string): void {
    console.log('📝 Code generated:', code.length, 'characters');
    this.runtimeProjectService.updateGeneratedCode(code);
  }

  onExecutionStarted(): void {
    console.log('▶️ Execution started');
    this.showMonitor = true;
  }

  onExecutionStopped(): void {
    console.log('⏹️ Execution stopped');
  }

  executeProject(): void {
    if (this.currentProject) {
      this.runtimeProjectService.executeProject(this.currentProject);
    }
  }

  stopExecution(): void {
    this.runtimeProjectService.stopExecution();
  }

  debugProject(): void {
    if (this.currentProject) {
      this.runtimeProjectService.debugProject(this.currentProject);
      this.showMonitor = true;
    }
  }

  loadProject(projectData: any): void {
    this.runtimeProjectService.loadProject(projectData);
    // Save to localStorage for next session
    localStorage.setItem('last-runtime-project', JSON.stringify(projectData));
  }

  toggleExecutionMonitor(): void {
    this.showMonitor = !this.showMonitor;
  }

  openSettings(): void {
    // TODO: Implement settings dialog
    console.log('⚙️ Settings not yet implemented');
  }

  clearExecutionLogs(): void {
    this.runtimeProjectService.clearLogs();
  }
}
