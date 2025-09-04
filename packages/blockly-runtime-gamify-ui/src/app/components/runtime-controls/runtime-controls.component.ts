import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
  selector: 'app-runtime-controls',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatListModule,
    MatProgressBarModule
  ],
  template: `
    <div class="runtime-controls">
      <mat-card class="control-card">
        <mat-card-header>
          <mat-card-title>Runtime Controls</mat-card-title>
        </mat-card-header>
        
        <mat-card-content>
          <!-- Project Info -->
          <div class="project-info" *ngIf="currentProject">
            <h4>{{ currentProject.metadata?.name }}</h4>
            <p class="project-description">{{ currentProject.metadata?.description || 'No description' }}</p>
            <div class="project-meta">
              <small>Version: {{ currentProject.metadata?.version }}</small>
              <small>Modified: {{ currentProject.metadata?.modifiedAt | date:'short' }}</small>
            </div>
          </div>

          <div class="no-project" *ngIf="!currentProject">
            <p>No project loaded</p>
            <button mat-raised-button color="primary" (click)="onLoadProject()">
              <mat-icon>folder_open</mat-icon>
              Load Project
            </button>
          </div>

          <mat-divider></mat-divider>

          <!-- Execution Controls -->
          <div class="execution-controls">
            <h4>Execution</h4>
            
            <div class="control-buttons">
              <button 
                mat-raised-button 
                color="primary" 
                [disabled]="!currentProject || isExecuting"
                (click)="onExecuteProject()">
                <mat-icon>play_arrow</mat-icon>
                Execute
              </button>

              <button 
                mat-raised-button 
                color="warn" 
                [disabled]="!isExecuting"
                (click)="onStopExecution()">
                <mat-icon>stop</mat-icon>
                Stop
              </button>

              <button 
                mat-raised-button 
                color="accent" 
                [disabled]="!currentProject || isExecuting"
                (click)="onDebugProject()">
                <mat-icon>bug_report</mat-icon>
                Debug
              </button>
            </div>

            <mat-progress-bar 
              *ngIf="isExecuting" 
              mode="indeterminate" 
              color="primary">
            </mat-progress-bar>
          </div>

          <mat-divider></mat-divider>

          <!-- Runtime Settings -->
          <div class="runtime-settings">
            <h4>Settings</h4>
            
            <mat-list>
              <mat-list-item>
                <mat-icon matListItemIcon>speed</mat-icon>
                <div matListItemTitle>Execution Speed</div>
                <div matListItemLine>{{ executionSpeed }}x</div>
              </mat-list-item>
              
              <mat-list-item>
                <mat-icon matListItemIcon>memory</mat-icon>
                <div matListItemTitle>Memory Usage</div>
                <div matListItemLine>{{ memoryUsage }}%</div>
              </mat-list-item>
              
              <mat-list-item>
                <mat-icon matListItemIcon>network_check</mat-icon>
                <div matListItemTitle>Connection Status</div>
                <div matListItemLine class="status-connected">Connected</div>
              </mat-list-item>
            </mat-list>
          </div>

          <mat-divider></mat-divider>

          <!-- Quick Actions -->
          <div class="quick-actions">
            <h4>Quick Actions</h4>
            
            <div class="action-buttons">
              <button mat-button (click)="onReloadProject()">
                <mat-icon>refresh</mat-icon>
                Reload
              </button>
              
              <button mat-button (click)="onValidateProject()">
                <mat-icon>check_circle</mat-icon>
                Validate
              </button>
              
              <button mat-button (click)="onExportResults()">
                <mat-icon>download</mat-icon>
                Export
              </button>
            </div>
          </div>
        </mat-card-content>
      </mat-card>

      <!-- Status Card -->
      <mat-card class="status-card">
        <mat-card-header>
          <mat-card-title>Status</mat-card-title>
        </mat-card-header>
        
        <mat-card-content>
          <div class="status-item">
            <mat-icon [class]="getStatusIcon()">{{ getStatusIcon() }}</mat-icon>
            <span class="status-text">{{ getStatusText() }}</span>
          </div>
          
          <div class="execution-time" *ngIf="executionStartTime">
            <small>Running for: {{ getExecutionTime() }}s</small>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .runtime-controls {
      display: flex;
      flex-direction: column;
      gap: 16px;
      height: 100%;
    }

    .control-card {
      flex: 1;
    }

    .project-info {
      margin-bottom: 16px;
    }

    .project-info h4 {
      margin: 0 0 8px 0;
      color: #333;
    }

    .project-description {
      margin: 0 0 8px 0;
      color: #666;
      font-size: 14px;
    }

    .project-meta {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .project-meta small {
      color: #888;
      font-size: 12px;
    }

    .no-project {
      text-align: center;
      padding: 20px 0;
    }

    .no-project p {
      color: #666;
      margin-bottom: 16px;
    }

    .execution-controls {
      margin: 16px 0;
    }

    .execution-controls h4 {
      margin: 0 0 12px 0;
      color: #333;
    }

    .control-buttons {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-bottom: 16px;
    }

    .control-buttons button {
      justify-content: flex-start;
    }

    .control-buttons mat-icon {
      margin-right: 8px;
    }

    .runtime-settings h4,
    .quick-actions h4 {
      margin: 16px 0 8px 0;
      color: #333;
    }

    .action-buttons {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .action-buttons button {
      justify-content: flex-start;
    }

    .action-buttons mat-icon {
      margin-right: 8px;
    }

    .status-card {
      flex-shrink: 0;
    }

    .status-item {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .status-text {
      font-weight: 500;
    }

    .status-connected {
      color: #4caf50;
    }

    .status-executing {
      color: #2196f3;
    }

    .status-error {
      color: #f44336;
    }

    .status-idle {
      color: #666;
    }

    .execution-time {
      margin-top: 8px;
      color: #666;
    }

    /* Icon colors based on status */
    .mat-icon.status-idle {
      color: #666;
    }

    .mat-icon.status-executing {
      color: #2196f3;
      animation: pulse 2s infinite;
    }

    .mat-icon.status-error {
      color: #f44336;
    }

    .mat-icon.status-completed {
      color: #4caf50;
    }

    @keyframes pulse {
      0% { opacity: 1; }
      50% { opacity: 0.5; }
      100% { opacity: 1; }
    }

    ::ng-deep .mat-mdc-list-item {
      height: auto !important;
      min-height: 48px;
    }
  `]
})
export class RuntimeControlsComponent implements OnInit {
  @Input() currentProject: any = null;
  @Input() isExecuting = false;
  @Output() executeProject = new EventEmitter<void>();
  @Output() stopExecution = new EventEmitter<void>();
  @Output() loadProject = new EventEmitter<any>();
  @Output() debugProject = new EventEmitter<void>();

  executionSpeed = 1.0;
  memoryUsage = 12;
  executionStartTime: Date | null = null;

  ngOnInit(): void {
    console.log('🎛️ Runtime Controls initialized');
  }

  onExecuteProject(): void {
    if (this.currentProject) {
      this.executionStartTime = new Date();
      this.executeProject.emit();
    }
  }

  onStopExecution(): void {
    this.executionStartTime = null;
    this.stopExecution.emit();
  }

  onLoadProject(): void {
    // Create a demo project with AlephScript blocks
    const mockProject = {
      id: 'aleph-demo-' + Date.now(),
      metadata: {
        name: 'AlephScript Demo Runtime',
        description: 'A demo project showcasing AlephScript blocks for runtime execution',
        version: '1.0.0',
        createdAt: new Date(),
        modifiedAt: new Date()
      },
      workspace: {
        xml: `<xml xmlns="https://developers.google.com/blockly/xml">
          <block type="bot_create" id="bot1" x="20" y="20">
            <field name="BOT_NAME">DemoBot</field>
            <value name="TOKEN">
              <block type="text" id="token1">
                <field name="TEXT">demo-token-123</field>
              </block>
            </value>
          </block>
          <block type="bot_connect" id="connect1" x="20" y="80">
            <value name="BOT">
              <block type="bot_create" id="bot2">
                <field name="BOT_NAME">RuntimeBot</field>
                <value name="TOKEN">
                  <block type="text" id="token2">
                    <field name="TEXT">runtime-token-456</field>
                  </block>
                </value>
              </block>
            </value>
            <next>
              <block type="message_send" id="msg1">
                <value name="BOT">
                  <block type="bot_create" id="bot3">
                    <field name="BOT_NAME">MessageBot</field>
                    <value name="TOKEN">
                      <block type="text" id="token3">
                        <field name="TEXT">msg-token-789</field>
                      </block>
                    </value>
                  </block>
                </value>
                <value name="MESSAGE">
                  <block type="text" id="msg_text">
                    <field name="TEXT">Hello from AlephScript Runtime!</field>
                  </block>
                </value>
                <value name="CHANNEL">
                  <block type="channel_create" id="channel1">
                    <field name="CHANNEL_NAME">runtime-demo</field>
                  </block>
                </value>
              </block>
            </next>
          </block>
        </xml>`,
        generatedCode: `// Generated AlephScript code\nconst bot = AlephScript.createBot('DemoBot', 'demo-token-123');\nbot.connect();\nconst messageBot = AlephScript.createBot('MessageBot', 'msg-token-789');\nconst channel = AlephScript.createChannel('runtime-demo');\nmessageBot.sendMessage('Hello from AlephScript Runtime!', channel);`
      }
    };
    
    this.loadProject.emit(mockProject);
    console.log('🚀 AlephScript demo project loaded');
  }

  onDebugProject(): void {
    this.debugProject.emit();
  }

  onReloadProject(): void {
    if (this.currentProject) {
      console.log('🔄 Reloading project:', this.currentProject.metadata.name);
      this.loadProject.emit(this.currentProject);
    }
  }

  onValidateProject(): void {
    if (this.currentProject) {
      console.log('✅ Validating project:', this.currentProject.metadata.name);
      // TODO: Implement project validation
    }
  }

  onExportResults(): void {
    console.log('📤 Exporting results...');
    // TODO: Implement results export
  }

  getStatusIcon(): string {
    if (this.isExecuting) return 'play_circle';
    if (this.currentProject) return 'check_circle';
    return 'radio_button_unchecked';
  }

  getStatusText(): string {
    if (this.isExecuting) return 'Executing...';
    if (this.currentProject) return 'Ready';
    return 'No Project';
  }

  getExecutionTime(): string {
    if (!this.executionStartTime) return '0';
    
    const now = new Date();
    const diff = Math.floor((now.getTime() - this.executionStartTime.getTime()) / 1000);
    return diff.toString();
  }
}
