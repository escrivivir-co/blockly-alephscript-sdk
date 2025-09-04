import { Component, signal, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { BlocklyWorkspaceComponent } from './blockly-workspace/blockly-workspace.component';
import { MonacoEditorComponent } from './monaco-editor/monaco-editor.component';
import { SocketService } from './socket.service';
import { OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, BlocklyWorkspaceComponent, MonacoEditorComponent],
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
}
