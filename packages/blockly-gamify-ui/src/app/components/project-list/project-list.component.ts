import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

// Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';

import { AlephScriptService } from '../../services/aleph-script.service';
import { BlocklyProjectService } from '../../services/blockly-project.service';
import { NavigationService } from '../../services/navigation.service';
import { BlocklyProject, ConnectionStatus } from '../../models/interfaces';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSlideToggleModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    MatDialogModule,
    MatInputModule,
    MatFormFieldModule
  ],
  template: `
    <div class="project-list-container">
      <!-- Header with project controls -->
      <mat-card class="project-header">
        <mat-card-header>
          <mat-card-title>
            <mat-icon>view_quilt</mat-icon>
            Blockly Projects
          </mat-card-title>
          <mat-card-subtitle>
            {{ projects.length }} project{{ projects.length !== 1 ? 's' : '' }}
          </mat-card-subtitle>
          <div class="header-actions">
            <button mat-raised-button 
                    color="primary" 
                    (click)="createNewProject()">
              <mat-icon>add</mat-icon>
              New Project
            </button>
            <button mat-button 
                    color="accent" 
                    (click)="importProject()">
              <mat-icon>upload</mat-icon>
              Import
            </button>
            <mat-slide-toggle 
              [(ngModel)]="autoSave"
              (change)="toggleAutoSave($event)"
              color="primary">
              Auto Save
            </mat-slide-toggle>
          </div>
        </mat-card-header>
      </mat-card>

      <!-- AlephScript Connection Status -->
      <mat-card class="connection-status" *ngIf="alephScriptStatus !== 'disconnected'">
        <mat-card-content>
          <div class="status-indicator">
            <mat-icon [color]="getStatusColor()">{{ getStatusIcon() }}</mat-icon>
            <span>AlephScript {{ alephScriptStatus }}</span>
            <button mat-button 
                    size="small" 
                    (click)="toggleAlephScript()"
                    [color]="alephScriptStatus === 'connected' ? 'warn' : 'primary'">
              {{ alephScriptStatus === 'connected' ? 'Disconnect' : 'Connect' }}
            </button>
          </div>
        </mat-card-content>
      </mat-card>

      <!-- Projects grid -->
      <div class="projects-grid" *ngIf="projects.length > 0">
        <mat-card 
          *ngFor="let project of projects" 
          class="project-card"
          [class.active]="project.status === 'active'"
          [class.inactive]="project.status === 'inactive'"
          [class.checking]="project.status === 'checking'">
          
          <mat-card-header>
            <mat-icon mat-card-avatar [color]="project.status === 'active' ? 'primary' : 'warn'">
              {{ project.status === 'active' ? 'view_quilt' : 'view_quilt_outlined' }}
            </mat-icon>
            <mat-card-title>{{ project.name }}</mat-card-title>
            <mat-card-subtitle>
              {{ project.description || 'No description' }}
              <div class="status-chips">
                <span class="chip" [class]="project.status === 'active' ? 'chip-primary' : 'chip-warn'">
                  {{ project.status }}
                </span>
                <span *ngIf="project.version" class="chip chip-accent">
                  v{{ project.version }}
                </span>
                <span *ngIf="project.blocks" class="chip chip-primary">
                  {{ project.blocks }} blocks
                </span>
              </div>
            </mat-card-subtitle>
          </mat-card-header>

          <mat-card-content>
            <div class="project-info">
              <div class="info-row" *ngIf="project.lastModified">
                <mat-icon>schedule</mat-icon>
                <span>Modified: {{ project.lastModified | date:'short' }}</span>
              </div>
              <div class="info-row" *ngIf="project.blocks !== undefined">
                <mat-icon>view_module</mat-icon>
                <span>{{ project.blocks }} blocks</span>
              </div>
              <div class="info-row" *ngIf="project.connections !== undefined">
                <mat-icon>device_hub</mat-icon>
                <span>{{ project.connections }} connections</span>
              </div>
            </div>
          </mat-card-content>

          <mat-card-actions align="end">
            <button mat-button 
                    (click)="openEditor(project)"
                    color="primary">
              <mat-icon>edit</mat-icon>
              Edit
            </button>
            <button mat-button 
                    (click)="exportProject(project)"
                    [disabled]="!project.workspace">
              <mat-icon>download</mat-icon>
              Export
            </button>
            <button mat-button 
                    (click)="duplicateProject(project)">
              <mat-icon>content_copy</mat-icon>
              Clone
            </button>
            <button mat-button 
                    (click)="deleteProject(project)"
                    color="warn">
              <mat-icon>delete</mat-icon>
              Delete
            </button>
          </mat-card-actions>
        </mat-card>
      </div>

      <!-- Empty state -->
      <div class="empty-state" *ngIf="projects.length === 0">
        <mat-icon>view_quilt</mat-icon>
        <h3>No Blockly Projects Found</h3>
        <p>Create your first project to start building with visual blocks!</p>
        <button mat-raised-button color="primary" (click)="createNewProject()">
          <mat-icon>add</mat-icon>
          Create First Project
        </button>
      </div>
    </div>
  `,
  styles: [`
    .project-list-container {
      padding: 20px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .project-header {
      margin-bottom: 20px;
    }

    .project-header mat-card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .header-actions {
      display: flex;
      gap: 10px;
      align-items: center;
      flex-wrap: wrap;
    }

    .connection-status {
      margin-bottom: 20px;
      background-color: #f5f5f5;
    }

    .status-indicator {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
      gap: 20px;
    }

    .project-card {
      transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
    }

    .project-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    }

    .project-card.active {
      border-left: 4px solid #4caf50;
    }

    .project-card.inactive {
      border-left: 4px solid #ff9800;
    }

    .project-card.checking {
      border-left: 4px solid #2196f3;
    }

    .status-chips {
      display: flex;
      gap: 8px;
      margin-top: 8px;
      flex-wrap: wrap;
    }

    .chip {
      padding: 4px 8px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 500;
      text-transform: uppercase;
    }

    .chip-primary {
      background-color: #e3f2fd;
      color: #1976d2;
    }

    .chip-accent {
      background-color: #fce4ec;
      color: #c2185b;
    }

    .chip-warn {
      background-color: #fff3e0;
      color: #f57c00;
    }

    .project-info {
      margin-top: 12px;
    }

    .info-row {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
      color: #666;
      font-size: 14px;
    }

    .info-row mat-icon {
      font-size: 18px;
      width: 18px;
      height: 18px;
    }

    .empty-state {
      text-align: center;
      padding: 60px 20px;
      color: #666;
    }

    .empty-state mat-icon {
      font-size: 72px;
      width: 72px;
      height: 72px;
      color: #ddd;
      margin-bottom: 20px;
    }

    .empty-state h3 {
      margin-bottom: 10px;
      color: #333;
    }

    .empty-state p {
      margin-bottom: 30px;
      max-width: 400px;
      margin-left: auto;
      margin-right: auto;
    }

    @media (max-width: 768px) {
      .project-list-container {
        padding: 10px;
      }

      .projects-grid {
        grid-template-columns: 1fr;
      }

      .header-actions {
        flex-direction: column;
        align-items: stretch;
      }
    }
  `]
})
export class ProjectListComponent implements OnInit, OnDestroy {
  projects: BlocklyProject[] = [];
  alephScriptStatus: ConnectionStatus = 'disconnected';
  autoSave = true;
  
  private destroy$ = new Subject<void>();

  constructor(
    private projectService: BlocklyProjectService,
    private alephScriptService: AlephScriptService,
    private navigationService: NavigationService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadProjects();
    this.subscribeToConnectionStatus();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadProjects(): void {
    this.projectService.getProjects()
      .pipe(takeUntil(this.destroy$))
      .subscribe(projects => {
        this.projects = projects;
      });
  }

  private subscribeToConnectionStatus(): void {
    this.alephScriptService.connectionStatus$
      .pipe(takeUntil(this.destroy$))
      .subscribe(status => {
        this.alephScriptStatus = status;
      });
  }

  createNewProject(): void {
    const name = prompt('Project name:');
    if (name) {
      const description = prompt('Project description (optional):');
      const project = this.projectService.createProject(name.trim(), description?.trim());
      this.openEditor(project);
    }
  }

  importProject(): void {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,.xml';
    input.onchange = (event: any) => {
      const file = event.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e: any) => {
          const content = e.target.result;
          const format = file.name.endsWith('.xml') ? 'xml' : 'json';
          try {
            const project = this.projectService.importProject(content, format);
            console.log('Project imported:', project);
          } catch (error) {
            console.error('Error importing project:', error);
            alert('Error importing project. Please check the file format.');
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  }

  openEditor(project: BlocklyProject): void {
    this.projectService.setCurrentProject(project);
    this.navigationService.navigateToEditor();
  }

  exportProject(project: BlocklyProject): void {
    const format = prompt('Export format (xml, json, javascript, typescript):', 'xml');
    if (format && ['xml', 'json', 'javascript', 'typescript'].includes(format)) {
      const content = this.projectService.exportProject(project.id, { 
        format: format as any 
      });
      
      if (content) {
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${project.name}.${format}`;
        a.click();
        URL.revokeObjectURL(url);
      }
    }
  }

  duplicateProject(project: BlocklyProject): void {
    const newName = prompt('New project name:', `${project.name} (Copy)`);
    if (newName) {
      const newProject = this.projectService.createProject(
        newName.trim(),
        project.description
      );
      
      if (project.workspace) {
        this.projectService.saveWorkspace(newProject.id, project.workspace);
      }
    }
  }

  deleteProject(project: BlocklyProject): void {
    if (confirm(`Are you sure you want to delete "${project.name}"?`)) {
      this.projectService.deleteProject(project.id);
    }
  }

  toggleAutoSave(event: any): void {
    this.autoSave = event.checked;
    localStorage.setItem('blockly-auto-save', this.autoSave.toString());
  }

  toggleAlephScript(): void {
    if (this.alephScriptStatus === 'connected') {
      this.alephScriptService.disconnect();
    } else {
      this.alephScriptService.connect();
    }
  }

  getStatusColor(): string {
    switch (this.alephScriptStatus) {
      case 'connected': return 'primary';
      case 'connecting': return 'accent';
      case 'error': return 'warn';
      default: return '';
    }
  }

  getStatusIcon(): string {
    switch (this.alephScriptStatus) {
      case 'connected': return 'cloud_done';
      case 'connecting': return 'cloud_sync';
      case 'error': return 'cloud_off';
      default: return 'cloud_queue';
    }
  }
}
