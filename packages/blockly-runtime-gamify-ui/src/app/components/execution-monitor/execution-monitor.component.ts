import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatBadgeModule } from '@angular/material/badge';
import { MatChipsModule } from '@angular/material/chips';

interface ExecutionLog {
  timestamp: Date;
  level: 'info' | 'warn' | 'error' | 'debug';
  message: string;
  source?: string;
  data?: any;
}

@Component({
  selector: 'app-execution-monitor',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    MatBadgeModule,
    MatChipsModule
  ],
  template: `
    <div class="execution-monitor">
      <mat-card class="monitor-card">
        <mat-card-header>
          <div class="header-content">
            <mat-card-title>Execution Monitor</mat-card-title>
            <div class="header-actions">
              <button 
                mat-icon-button 
                (click)="toggleAutoScroll()" 
                [color]="autoScroll ? 'accent' : 'basic'"
                title="Toggle auto-scroll">
                <mat-icon>{{ autoScroll ? 'keyboard_arrow_down' : 'keyboard_double_arrow_down' }}</mat-icon>
              </button>
              <button 
                mat-icon-button 
                (click)="onClearLogs()"
                title="Clear logs">
                <mat-icon>clear</mat-icon>
              </button>
            </div>
          </div>
        </mat-card-header>

        <mat-card-content>
          <!-- Status Overview -->
          <div class="status-overview">
            <mat-chip-set>
              <mat-chip [color]="isExecuting ? 'primary' : 'basic'">
                <mat-icon>{{ isExecuting ? 'play_arrow' : 'pause' }}</mat-icon>
                {{ isExecuting ? 'Running' : 'Stopped' }}
              </mat-chip>
              
              <mat-chip 
                *ngIf="errorCount > 0" 
                color="warn"
                [matBadge]="errorCount"
                matBadgeColor="warn">
                <mat-icon>error</mat-icon>
                Errors
              </mat-chip>
              
              <mat-chip 
                *ngIf="warningCount > 0" 
                color="accent"
                [matBadge]="warningCount"
                matBadgeColor="accent">
                <mat-icon>warning</mat-icon>
                Warnings
              </mat-chip>
              
              <mat-chip color="basic">
                <mat-icon>list</mat-icon>
                {{ executionLogs.length }} logs
              </mat-chip>
            </mat-chip-set>
          </div>

          <!-- Log Filters -->
          <div class="log-filters">
            <mat-chip-set>
              <mat-chip-option 
                [selected]="showLevel('info')" 
                (click)="toggleLevel('info')"
                color="basic">
                <mat-icon>info</mat-icon>
                Info
              </mat-chip-option>
              
              <mat-chip-option 
                [selected]="showLevel('warn')" 
                (click)="toggleLevel('warn')"
                color="accent">
                <mat-icon>warning</mat-icon>
                Warn
              </mat-chip-option>
              
              <mat-chip-option 
                [selected]="showLevel('error')" 
                (click)="toggleLevel('error')"
                color="warn">
                <mat-icon>error</mat-icon>
                Error
              </mat-chip-option>
              
              <mat-chip-option 
                [selected]="showLevel('debug')" 
                (click)="toggleLevel('debug')"
                color="basic">
                <mat-icon>bug_report</mat-icon>
                Debug
              </mat-chip-option>
            </mat-chip-set>
          </div>

          <!-- Logs Display -->
          <div class="logs-container" #logsContainer>
            <div 
              *ngIf="filteredLogs.length === 0" 
              class="no-logs">
              <mat-icon>inbox</mat-icon>
              <p>No logs to display</p>
              <small>Execution logs will appear here</small>
            </div>

            <div 
              *ngFor="let log of filteredLogs; trackBy: trackByLog" 
              class="log-entry"
              [ngClass]="'log-' + log.level">
              
              <div class="log-header">
                <mat-icon class="log-icon">{{ getLogIcon(log.level) }}</mat-icon>
                <span class="log-timestamp">{{ log.timestamp | date:'HH:mm:ss.SSS' }}</span>
                <span class="log-source" *ngIf="log.source">[{{ log.source }}]</span>
              </div>
              
              <div class="log-message">{{ log.message }}</div>
              
              <div class="log-data" *ngIf="log.data">
                <details>
                  <summary>Data</summary>
                  <pre>{{ formatLogData(log.data) }}</pre>
                </details>
              </div>
            </div>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .execution-monitor {
      height: 100%;
      display: flex;
      flex-direction: column;
    }

    .monitor-card {
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .monitor-card .mat-mdc-card-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      padding: 16px !important;
    }

    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
    }

    .header-actions {
      display: flex;
      gap: 8px;
    }

    .status-overview {
      margin-bottom: 16px;
    }

    .log-filters {
      margin-bottom: 16px;
    }

    .log-filters mat-chip-set {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .logs-container {
      flex: 1;
      background: #1a1a1a;
      border-radius: 4px;
      padding: 12px;
      overflow-y: auto;
      max-height: 400px;
      font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
      font-size: 13px;
      line-height: 1.4;
    }

    .no-logs {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 200px;
      color: #666;
      text-align: center;
    }

    .no-logs mat-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      margin-bottom: 16px;
      opacity: 0.5;
    }

    .log-entry {
      margin-bottom: 12px;
      padding: 8px;
      border-left: 3px solid #333;
      background: rgba(255, 255, 255, 0.02);
      border-radius: 0 4px 4px 0;
    }

    .log-entry.log-info {
      border-left-color: #2196f3;
    }

    .log-entry.log-warn {
      border-left-color: #ff9800;
      background: rgba(255, 152, 0, 0.1);
    }

    .log-entry.log-error {
      border-left-color: #f44336;
      background: rgba(244, 67, 54, 0.1);
    }

    .log-entry.log-debug {
      border-left-color: #9c27b0;
      opacity: 0.8;
    }

    .log-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 4px;
    }

    .log-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
    }

    .log-timestamp {
      color: #888;
      font-size: 11px;
    }

    .log-source {
      color: #666;
      font-size: 11px;
      background: rgba(255, 255, 255, 0.1);
      padding: 2px 6px;
      border-radius: 2px;
    }

    .log-message {
      color: #e0e0e0;
    }

    .log-data {
      margin-top: 8px;
    }

    .log-data details {
      cursor: pointer;
    }

    .log-data summary {
      color: #888;
      font-size: 11px;
      padding: 4px 0;
    }

    .log-data pre {
      background: rgba(0, 0, 0, 0.3);
      padding: 8px;
      border-radius: 4px;
      margin: 4px 0 0 0;
      font-size: 11px;
      overflow-x: auto;
      color: #ccc;
    }

    /* Color coding for different log levels */
    .log-info .log-icon {
      color: #2196f3;
    }

    .log-warn .log-icon {
      color: #ff9800;
    }

    .log-error .log-icon {
      color: #f44336;
    }

    .log-debug .log-icon {
      color: #9c27b0;
    }

    /* Scrollbar styling */
    .logs-container::-webkit-scrollbar {
      width: 8px;
    }

    .logs-container::-webkit-scrollbar-track {
      background: #2a2a2a;
    }

    .logs-container::-webkit-scrollbar-thumb {
      background: #555;
      border-radius: 4px;
    }

    .logs-container::-webkit-scrollbar-thumb:hover {
      background: #666;
    }
  `]
})
export class ExecutionMonitorComponent implements OnInit, OnChanges {
  @Input() executionLogs: ExecutionLog[] = [];
  @Input() isExecuting = false;
  @Output() clearLogs = new EventEmitter<void>();

  filteredLogs: ExecutionLog[] = [];
  visibleLevels = new Set<string>(['info', 'warn', 'error', 'debug']);
  autoScroll = true;

  errorCount = 0;
  warningCount = 0;

  ngOnInit(): void {
    this.updateFilteredLogs();
    console.log('📊 Execution Monitor initialized');
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['executionLogs']) {
      this.updateFilteredLogs();
      this.updateCounts();
      
      if (this.autoScroll) {
        setTimeout(() => this.scrollToBottom(), 100);
      }
    }
  }

  trackByLog(index: number, log: ExecutionLog): string {
    return `${log.timestamp.getTime()}-${log.level}-${index}`;
  }

  toggleLevel(level: string): void {
    if (this.visibleLevels.has(level)) {
      this.visibleLevels.delete(level);
    } else {
      this.visibleLevels.add(level);
    }
    this.updateFilteredLogs();
  }

  showLevel(level: string): boolean {
    return this.visibleLevels.has(level);
  }

  toggleAutoScroll(): void {
    this.autoScroll = !this.autoScroll;
    if (this.autoScroll) {
      this.scrollToBottom();
    }
  }

  onClearLogs(): void {
    this.clearLogs.emit();
  }

  getLogIcon(level: string): string {
    switch (level) {
      case 'info': return 'info';
      case 'warn': return 'warning';
      case 'error': return 'error';
      case 'debug': return 'bug_report';
      default: return 'fiber_manual_record';
    }
  }

  formatLogData(data: any): string {
    try {
      return JSON.stringify(data, null, 2);
    } catch {
      return String(data);
    }
  }

  private updateFilteredLogs(): void {
    this.filteredLogs = this.executionLogs.filter(log => 
      this.visibleLevels.has(log.level)
    );
  }

  private updateCounts(): void {
    this.errorCount = this.executionLogs.filter(log => log.level === 'error').length;
    this.warningCount = this.executionLogs.filter(log => log.level === 'warn').length;
  }

  private scrollToBottom(): void {
    const container = document.querySelector('.logs-container');
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }
}
