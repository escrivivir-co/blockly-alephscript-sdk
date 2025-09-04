import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import { ProjectListComponent } from './components/project-list/project-list.component';
import { BlocklyEditorComponent } from './components/blockly-editor/blockly-editor.component';
import { NavigationService, AppView } from './services/navigation.service';
import { SampleProjectsService } from './services/sample-projects.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatIconModule,
    ProjectListComponent,
    BlocklyEditorComponent
  ],
  template: `
    <div class="app-container">
      <mat-toolbar color="primary">
        <mat-icon>view_quilt</mat-icon>
        <span>Blockly AlephScript Manager</span>
        <span class="toolbar-spacer"></span>
        <mat-icon>settings</mat-icon>
      </mat-toolbar>
      
      <main class="main-content">
        <app-project-list *ngIf="currentView === 'project-list'"></app-project-list>
        <app-blockly-editor *ngIf="currentView === 'blockly-editor'"></app-blockly-editor>
      </main>
    </div>
  `,
  styles: [`
    .app-container {
      height: 100vh;
      display: flex;
      flex-direction: column;
    }
    
    .toolbar-spacer {
      flex: 1 1 auto;
    }
    
    .main-content {
      flex: 1;
      overflow: auto;
      background: #f5f5f5;
    }
    
    mat-toolbar {
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    
    mat-toolbar span {
      margin-left: 8px;
    }
  `]
})
export class AppComponent implements OnInit, OnDestroy {
  currentView: AppView = 'project-list';
  private destroy$ = new Subject<void>();

  constructor(
    private navigationService: NavigationService,
    private sampleProjectsService: SampleProjectsService
  ) {}

  ngOnInit(): void {
    // Initialize sample projects if needed
    this.sampleProjectsService.initializeSampleProjects();
    
    this.navigationService.currentView$
      .pipe(takeUntil(this.destroy$))
      .subscribe(view => {
        this.currentView = view;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  title = 'Blockly AlephScript Manager';
}
