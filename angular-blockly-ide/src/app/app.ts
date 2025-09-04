import { Component, signal, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterOutlet } from '@angular/router';
import { BlocklyWorkspaceComponent } from './blockly-workspace/blockly-workspace.component';
import { MonacoEditorComponent } from './monaco-editor/monaco-editor.component';
import { SocketService } from './socket.service';
import { OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';

export interface ProjectMetadata {
  id: string;
  name: string;
  description: string;
  version: string;
  createdAt: Date;
  lastModified: Date;
  author: string;
  tags: string[];
  blockCount?: number;
  codeLines?: number;
}

export interface ProjectData {
  metadata: ProjectMetadata;
  workspaceXml: string;
  generatedCode: string;
}

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule, HttpClientModule, RouterOutlet, BlocklyWorkspaceComponent, MonacoEditorComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, OnDestroy {
  protected readonly title = signal('Blockly Visual Programming IDE');
  
  @ViewChild(BlocklyWorkspaceComponent) blocklyWorkspace!: BlocklyWorkspaceComponent;
  @ViewChild(MonacoEditorComponent) monacoEditor!: MonacoEditorComponent;

  generatedCode = '';
  isConnected = false;
  currentUserId = `user_${Math.random().toString(36).substr(2, 9)}`;
  currentRoomId = 'main-room';
  
  // Project Management
  currentProject?: ProjectData;
  recentProjects: ProjectMetadata[] = [];
  showProjectDialog = false;
  showNewProjectDialog = false;
  showExportDialog = false;
  
  // Project Form Data
  newProjectForm = {
    name: '',
    description: '',
    author: '',
    tags: ''
  };
  
  // UI State
  showSidebar = true;
  activeTheme = 'dark';
  editorConfig = {
    fontSize: 14,
    wordWrap: true,
    minimap: true
  };
  
  // Project Pack Management
  availableProjectPacks = [
    { id: 'default', name: 'Default Toolbox', description: 'Standard Blockly blocks for general programming' },
    { id: 'bot-chat-project', name: 'Bot Chat System', description: 'Specialized blocks for Socket.io bot communication' }
  ];
  currentProjectPack = 'default';
  
  // Statistics
  projectStats = {
    blockCount: 0,
    codeLines: 0,
    lastSaved: null as Date | null
  };
  
  private subscriptions: Subscription[] = [];

  constructor(private socketService: SocketService) {}

  ngOnInit(): void {
    // Subscribe to socket connection status
    this.subscriptions.push(
      this.socketService.connected$.subscribe(connected => {
        this.isConnected = connected;
      })
    );

    // Subscribe to workspace changes from other users
    this.subscriptions.push(
      this.socketService.onWorkspaceChange().subscribe(data => {
        if (data.userId !== this.currentUserId && this.blocklyWorkspace) {
          this.blocklyWorkspace.loadProject(data.workspaceXml);
        }
      })
    );

    // Load recent projects from localStorage
    this.loadRecentProjects();
    
    // Auto-save every 30 seconds
    setInterval(() => {
      if (this.currentProject) {
        this.autoSaveProject();
      }
    }, 30000);
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
    this.socketService.disconnect();
  }

  onCodeGenerated = (code: string): void => {
    this.generatedCode = code;
    if (this.monacoEditor) {
      this.monacoEditor.updateCode(code);
    }
    
    // Update project statistics
    this.updateProjectStats();
    
    // Broadcast changes to other users if connected
    if (this.isConnected && this.blocklyWorkspace) {
      const workspaceXml = this.blocklyWorkspace.saveProject();
      // Note: Need to implement broadcastWorkspaceChange in SocketService
    }
  };

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file && file.name.endsWith('.xml')) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        const xmlContent = e.target.result;
        if (this.blocklyWorkspace) {
          this.blocklyWorkspace.loadProject(xmlContent);
        }
      };
      reader.readAsText(file);
    }
  }

  saveProject(): void {
    if (this.blocklyWorkspace) {
      const projectXml = this.blocklyWorkspace.saveProject();
      const blob = new Blob([projectXml], { type: 'text/xml' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'blockly-project.xml';
      a.click();
      window.URL.revokeObjectURL(url);
    }
  }

  clearWorkspace(): void {
    if (this.blocklyWorkspace) {
      this.blocklyWorkspace.clearWorkspace();
    }
  }

  connectSocket(): void {
    this.socketService.connect();
    this.socketService.joinRoom(this.currentRoomId, this.currentUserId);
  }

  disconnectSocket(): void {
    this.socketService.leaveRoom(this.currentRoomId, this.currentUserId);
    this.socketService.disconnect();
  }

  executeGeneratedCode(): void {
    if (this.monacoEditor) {
      this.monacoEditor.executeCode();
    }
  }

  // Project Management Methods
  loadRecentProjects(): void {
    const stored = localStorage.getItem('blockly-recent-projects');
    if (stored) {
      try {
        this.recentProjects = JSON.parse(stored);
      } catch (error) {
        console.warn('Failed to load recent projects:', error);
        this.recentProjects = [];
      }
    }
  }

  saveRecentProjects(): void {
    localStorage.setItem('blockly-recent-projects', JSON.stringify(this.recentProjects));
  }

  autoSaveProject(): void {
    if (this.currentProject && this.blocklyWorkspace) {
      const workspaceXml = this.blocklyWorkspace.saveProject();
      this.currentProject.workspaceXml = workspaceXml;
      this.currentProject.generatedCode = this.generatedCode;
      this.currentProject.metadata.lastModified = new Date();
      
      // Save to localStorage
      localStorage.setItem(`blockly-project-${this.currentProject.metadata.id}`, JSON.stringify(this.currentProject));
      this.projectStats.lastSaved = new Date();
    }
  }

  updateProjectStats(): void {
    this.projectStats.codeLines = this.generatedCode.split('\n').length;
    
    // Simple block count estimation (could be improved with actual Blockly workspace inspection)
    if (this.blocklyWorkspace) {
      const xml = this.blocklyWorkspace.saveProject();
      const blockMatches = xml.match(/<block/g);
      this.projectStats.blockCount = blockMatches ? blockMatches.length : 0;
    }
    
    if (this.currentProject) {
      this.currentProject.metadata.blockCount = this.projectStats.blockCount;
      this.currentProject.metadata.codeLines = this.projectStats.codeLines;
    }
  }

  // New Project Management
  openNewProjectDialog(): void {
    this.showNewProjectDialog = true;
    this.newProjectForm = {
      name: '',
      description: '',
      author: this.currentUserId,
      tags: ''
    };
  }

  closeNewProjectDialog(): void {
    this.showNewProjectDialog = false;
  }

  createNewProject(): void {
    if (!this.newProjectForm.name.trim()) {
      alert('Project name is required!');
      return;
    }

    const projectId = `project_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const now = new Date();
    
    const newProject: ProjectData = {
      metadata: {
        id: projectId,
        name: this.newProjectForm.name.trim(),
        description: this.newProjectForm.description.trim(),
        version: '1.0.0',
        createdAt: now,
        lastModified: now,
        author: this.newProjectForm.author.trim() || this.currentUserId,
        tags: this.newProjectForm.tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0),
        blockCount: 0,
        codeLines: 0
      },
      workspaceXml: '<xml xmlns="https://developers.google.com/blockly/xml"></xml>',
      generatedCode: ''
    };

    this.currentProject = newProject;
    this.addToRecentProjects(newProject.metadata);
    this.clearWorkspace();
    this.closeNewProjectDialog();
  }

  loadProject(project: ProjectMetadata): void {
    const stored = localStorage.getItem(`blockly-project-${project.id}`);
    if (stored) {
      try {
        this.currentProject = JSON.parse(stored);
        if (this.blocklyWorkspace && this.currentProject) {
          this.blocklyWorkspace.loadProject(this.currentProject.workspaceXml);
          this.generatedCode = this.currentProject.generatedCode;
        }
      } catch (error) {
        console.error('Failed to load project:', error);
        alert('Failed to load project. The file may be corrupted.');
      }
    }
  }

  deleteProject(project: ProjectMetadata): void {
    if (confirm(`Are you sure you want to delete "${project.name}"?`)) {
      localStorage.removeItem(`blockly-project-${project.id}`);
      this.recentProjects = this.recentProjects.filter(p => p.id !== project.id);
      this.saveRecentProjects();
      
      if (this.currentProject?.metadata.id === project.id) {
        this.currentProject = undefined;
        this.clearWorkspace();
      }
    }
  }

  addToRecentProjects(metadata: ProjectMetadata): void {
    this.recentProjects = this.recentProjects.filter(p => p.id !== metadata.id);
    this.recentProjects.unshift(metadata);
    this.recentProjects = this.recentProjects.slice(0, 10); // Keep only 10 recent projects
    this.saveRecentProjects();
  }

  // Export Functions
  openExportDialog(): void {
    this.showExportDialog = true;
  }

  closeExportDialog(): void {
    this.showExportDialog = false;
  }

  exportProject(format: 'json' | 'xml' | 'js'): void {
    if (!this.currentProject && !this.blocklyWorkspace) {
      alert('No project to export!');
      return;
    }

    let content: string;
    let filename: string;
    let mimeType: string;

    switch (format) {
      case 'json':
        const exportData = {
          ...this.currentProject,
          workspaceXml: this.blocklyWorkspace?.saveProject() || '',
          generatedCode: this.generatedCode
        };
        content = JSON.stringify(exportData, null, 2);
        filename = `${this.currentProject?.metadata.name || 'blockly-project'}.json`;
        mimeType = 'application/json';
        break;
      
      case 'xml':
        content = this.blocklyWorkspace?.saveProject() || '';
        filename = `${this.currentProject?.metadata.name || 'blockly-project'}.xml`;
        mimeType = 'text/xml';
        break;
      
      case 'js':
        content = this.generatedCode;
        filename = `${this.currentProject?.metadata.name || 'blockly-project'}.js`;
        mimeType = 'text/javascript';
        break;
      
      default:
        alert('Invalid export format!');
        return;
    }

    const blob = new Blob([content], { type: mimeType });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
    
    this.closeExportDialog();
  }

  // Theme and UI Methods
  toggleSidebar(): void {
    this.showSidebar = !this.showSidebar;
  }

  switchTheme(theme: 'dark' | 'light'): void {
    this.activeTheme = theme;
    if (this.monacoEditor) {
      this.monacoEditor.setTheme(theme);
    }
  }

  updateEditorConfig(config: Partial<typeof this.editorConfig>): void {
    this.editorConfig = { ...this.editorConfig, ...config };
    // Apply configuration to Monaco Editor if needed
  }

  // Project Pack Methods
  async switchProjectPack(packId: string): Promise<void> {
    console.log(`🔄 Switching to project pack: ${packId}`);
    this.currentProjectPack = packId;
    
    if (packId === 'default') {
      // Reset to default toolbox
      window.location.reload(); // Simple reset for now
    } else {
      // Load the specialized project pack
      if (this.blocklyWorkspace) {
        await this.blocklyWorkspace.switchToProjectPack(packId);
      }
    }
  }

  loadBotChatDemo(): void {
    this.switchProjectPack('bot-chat-project');
  }

  getCurrentPackName(): string {
    const pack = this.availableProjectPacks.find(p => p.id === this.currentProjectPack);
    return pack ? pack.name : 'Unknown';
  }
}
