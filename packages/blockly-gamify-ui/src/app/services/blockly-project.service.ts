import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { BlocklyProject, BlocklyWorkspaceData, ProjectExportOptions } from '../models/interfaces';

@Injectable({
  providedIn: 'root'
})
export class BlocklyProjectService {
  private projectsSubject = new BehaviorSubject<BlocklyProject[]>([]);
  public projects$ = this.projectsSubject.asObservable();

  private currentProjectSubject = new BehaviorSubject<BlocklyProject | null>(null);
  public currentProject$ = this.currentProjectSubject.asObservable();

  constructor() {
    this.loadProjectsFromStorage();
  }

  private loadProjectsFromStorage(): void {
    const stored = localStorage.getItem('blockly-projects');
    if (stored) {
      try {
        const projects = JSON.parse(stored);
        this.projectsSubject.next(projects);
      } catch (error) {
        console.error('Error loading projects from storage:', error);
      }
    }
  }

  private saveProjectsToStorage(): void {
    const projects = this.projectsSubject.value;
    localStorage.setItem('blockly-projects', JSON.stringify(projects));
  }

  createProject(name: string, description?: string): BlocklyProject {
    const newProject: BlocklyProject = {
      id: this.generateId(),
      name: name,
      description: description,
      status: 'inactive',
      version: '1.0.0',
      lastModified: new Date(),
      blocks: 0,
      connections: 0
    };

    const currentProjects = this.projectsSubject.value;
    const updatedProjects = [...currentProjects, newProject];
    this.projectsSubject.next(updatedProjects);
    this.saveProjectsToStorage();

    return newProject;
  }

  updateProject(projectId: string, updates: Partial<BlocklyProject>): void {
    const currentProjects = this.projectsSubject.value;
    const index = currentProjects.findIndex(p => p.id === projectId);
    
    if (index !== -1) {
      currentProjects[index] = {
        ...currentProjects[index],
        ...updates,
        lastModified: new Date()
      };
      
      this.projectsSubject.next([...currentProjects]);
      this.saveProjectsToStorage();
      
      // Update current project if it's the one being updated
      const currentProject = this.currentProjectSubject.value;
      if (currentProject && currentProject.id === projectId) {
        this.currentProjectSubject.next(currentProjects[index]);
      }
    }
  }

  deleteProject(projectId: string): void {
    const currentProjects = this.projectsSubject.value;
    const filteredProjects = currentProjects.filter(p => p.id !== projectId);
    this.projectsSubject.next(filteredProjects);
    this.saveProjectsToStorage();

    // Clear current project if it's the one being deleted
    const currentProject = this.currentProjectSubject.value;
    if (currentProject && currentProject.id === projectId) {
      this.currentProjectSubject.next(null);
    }
  }

  setCurrentProject(project: BlocklyProject | null): void {
    this.currentProjectSubject.next(project);
  }

  saveWorkspace(projectId: string, workspaceData: BlocklyWorkspaceData): void {
    this.updateProject(projectId, { 
      workspace: workspaceData,
      status: 'active'
    });
  }

  exportProject(projectId: string, options: ProjectExportOptions): string | null {
    const project = this.projectsSubject.value.find(p => p.id === projectId);
    if (!project || !project.workspace) {
      return null;
    }

    switch (options.format) {
      case 'xml':
        return project.workspace.xml;
      case 'json':
        return project.workspace.json || JSON.stringify(project.workspace, null, 2);
      case 'javascript':
        return project.workspace.javascript || '// No JavaScript code generated yet';
      case 'typescript':
        return this.convertToTypeScript(project.workspace.javascript || '');
      default:
        return project.workspace.xml;
    }
  }

  importProject(data: string, format: 'xml' | 'json'): BlocklyProject {
    let projectData: any = {};
    
    try {
      if (format === 'json') {
        projectData = JSON.parse(data);
      }
    } catch (error) {
      console.error('Error parsing import data:', error);
    }

    const project = this.createProject(
      projectData.name || `Imported Project ${Date.now()}`,
      projectData.description || 'Imported project'
    );

    const workspaceData: BlocklyWorkspaceData = {
      xml: format === 'xml' ? data : projectData.workspace?.xml || '',
      json: format === 'json' ? data : projectData.workspace?.json,
      javascript: projectData.workspace?.javascript
    };

    this.saveWorkspace(project.id, workspaceData);
    return project;
  }

  private generateId(): string {
    return 'project-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
  }

  private convertToTypeScript(jsCode: string): string {
    // Basic conversion to TypeScript - can be enhanced
    const tsHeader = `// Generated TypeScript from Blockly
import { AlephScriptClient } from 'alephscript-client';

interface AlephScriptBot {
  name: string;
  connect(): Promise<void>;
  sendMessage(message: string, channel?: string): void;
  disconnect(): void;
}

`;
    return tsHeader + jsCode;
  }

  getProjects(): Observable<BlocklyProject[]> {
    return this.projects$;
  }

  getCurrentProject(): Observable<BlocklyProject | null> {
    return this.currentProject$;
  }
}
