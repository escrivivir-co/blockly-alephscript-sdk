import { Component, Input, Output, EventEmitter, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';

import * as Blockly from 'blockly';
import { javascriptGenerator } from 'blockly/javascript';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import { AlephScriptBlocksService } from '../../services/alephscript-blocks.service';

@Component({
  selector: 'app-blockly-runtime-workspace',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTabsModule
  ],
  template: `
    <div class="runtime-workspace-container">
      <div class="workspace-tabs">
        <mat-tab-group [(selectedIndex)]="selectedTab" (selectedIndexChange)="onTabChange($event)">
          <mat-tab label="Visual Blocks">
            <div class="workspace-header">
              <div class="workspace-info">
                <h3>{{ projectData?.metadata?.name || 'Runtime Project' }}</h3>
                <p>Runtime execution view - blocks are read-only</p>
              </div>
              <div class="workspace-actions">
                <button mat-icon-button (click)="generateCode()" title="Generate Code">
                  <mat-icon>code</mat-icon>
                </button>
                <button mat-icon-button (click)="resetWorkspace()" title="Reset View">
                  <mat-icon>refresh</mat-icon>
                </button>
              </div>
            </div>
            
            <div class="blockly-container">
              <div #blocklyDiv class="blockly-workspace"></div>
            </div>
          </mat-tab>
          
          <mat-tab label="Generated Code">
            <div class="code-container">
              <div class="code-header">
                <h4>Generated JavaScript Code</h4>
                <button mat-button (click)="copyCode()" color="primary">
                  <mat-icon>content_copy</mat-icon>
                  Copy Code
                </button>
              </div>
              <pre class="generated-code">{{ generatedCode || '// No code generated yet' }}</pre>
            </div>
          </mat-tab>
        </mat-tab-group>
      </div>
    </div>
  `,
  styles: [`
    .runtime-workspace-container {
      height: 100%;
      display: flex;
      flex-direction: column;
    }

    .workspace-tabs {
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .workspace-tabs ::ng-deep .mat-mdc-tab-group {
      height: 100%;
    }

    .workspace-tabs ::ng-deep .mat-mdc-tab-body-wrapper {
      flex: 1;
    }

    .workspace-tabs ::ng-deep .mat-mdc-tab-body {
      height: 100%;
    }

    .workspace-tabs ::ng-deep .mat-mdc-tab-body-content {
      height: 100%;
      display: flex;
      flex-direction: column;
    }

    .workspace-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px;
      background: #f5f5f5;
      border-bottom: 1px solid #ddd;
    }

    .workspace-info h3 {
      margin: 0 0 4px 0;
      color: #333;
    }

    .workspace-info p {
      margin: 0;
      color: #666;
      font-size: 14px;
    }

    .workspace-actions {
      display: flex;
      gap: 8px;
    }

    .blockly-container {
      flex: 1;
      position: relative;
      min-height: 400px;
    }

    .blockly-workspace {
      height: 100%;
      width: 100%;
    }

    .code-container {
      flex: 1;
      display: flex;
      flex-direction: column;
      padding: 16px;
    }

    .code-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
    }

    .code-header h4 {
      margin: 0;
      color: #333;
    }

    .generated-code {
      flex: 1;
      background: #1e1e1e;
      color: #d4d4d4;
      padding: 16px;
      border-radius: 4px;
      font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
      font-size: 14px;
      line-height: 1.4;
      overflow: auto;
      white-space: pre-wrap;
      word-wrap: break-word;
      min-height: 300px;
    }

    /* Runtime-specific styling */
    .runtime-workspace-container ::ng-deep .blocklyToolboxDiv {
      opacity: 0.7;
      pointer-events: none;
    }

    .runtime-workspace-container ::ng-deep .blocklyWorkspace {
      background-image: linear-gradient(45deg, #f5f5f5 25%, transparent 25%), 
                        linear-gradient(-45deg, #f5f5f5 25%, transparent 25%), 
                        linear-gradient(45deg, transparent 75%, #f5f5f5 75%), 
                        linear-gradient(-45deg, transparent 75%, #f5f5f5 75%);
      background-size: 20px 20px;
      background-position: 0 0, 0 10px, 10px -10px, -10px 0px;
    }
  `]
})
export class BlocklyRuntimeWorkspaceComponent implements OnInit, OnDestroy, AfterViewInit {
  @Input() projectData: any = null;
  @Output() codeGenerated = new EventEmitter<string>();
  @Output() executionStarted = new EventEmitter<void>();
  @Output() executionStopped = new EventEmitter<void>();

  @ViewChild('blocklyDiv', { static: true }) blocklyDiv!: ElementRef;

  private workspace: Blockly.WorkspaceSvg | null = null;
  private destroy$ = new Subject<void>();

  selectedTab = 0;
  generatedCode = '';

  constructor(private alephScriptBlocks: AlephScriptBlocksService) {}

  ngOnInit(): void {
    console.log('🔧 Runtime Workspace initializing...');
  }

  ngAfterViewInit(): void {
    this.initializeBlocklyWorkspace();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.disposeWorkspace();
  }

  private async initializeBlocklyWorkspace(): Promise<void> {
    try {
      // Initialize AlephScript blocks first
      await this.alephScriptBlocks.initializeAlephScriptBlocks();
      
      // Get the custom toolbox
      const toolbox = this.alephScriptBlocks.getToolbox();
      
      const options = {
        toolbox: toolbox,
        grid: {
          spacing: 25,
          length: 3,
          colour: '#ccc',
          snap: true
        },
        zoom: {
          controls: true,
          wheel: true,
          startScale: 0.8,
          maxScale: 3,
          minScale: 0.3,
          scaleSpeed: 1.2
        },
        trashcan: false, // Disable trash for runtime view
        readOnly: true, // Make workspace read-only for runtime
        scrollbars: true,
        theme: Blockly.Themes.Classic
      };

      this.workspace = Blockly.inject(this.blocklyDiv.nativeElement, options);

      // Disable all interactions for runtime view
      this.makeWorkspaceReadOnly();

      // Now load project data
      this.loadProjectData();

      console.log('✅ Runtime Blockly workspace initialized with AlephScript blocks');
      
    } catch (error) {
      console.error('❌ Error initializing Blockly workspace:', error);
    }
  }

  private makeWorkspaceReadOnly(): void {
    if (!this.workspace) return;

    // Disable drag and drop
    this.workspace.options.readOnly = true;
    
    // Hide toolbox by making it non-interactive
    const toolboxDiv = document.querySelector('.blocklyToolboxDiv') as HTMLElement;
    if (toolboxDiv) {
      toolboxDiv.style.pointerEvents = 'none';
      toolboxDiv.style.opacity = '0.5';
    }
  }

  private loadProjectData(): void {
    if (!this.projectData || !this.workspace) {
      return;
    }

    try {
      const { workspace: projectWorkspace } = this.projectData;
      
      if (projectWorkspace?.xml) {
        const xml = Blockly.utils.xml.textToDom(projectWorkspace.xml);
        Blockly.Xml.domToWorkspace(xml, this.workspace);
        console.log('📝 Project blocks loaded into runtime workspace');
      }

      if (projectWorkspace?.generatedCode) {
        this.generatedCode = projectWorkspace.generatedCode;
      } else {
        this.generateCode();
      }

    } catch (error) {
      console.error('❌ Error loading project data:', error);
    }
  }

  generateCode(): void {
    if (!this.workspace) return;

    try {
      // Generate JavaScript code using the new Blockly API
      const code = javascriptGenerator.workspaceToCode(this.workspace);
      this.generatedCode = code || '// No blocks to generate code from';
      this.codeGenerated.emit(this.generatedCode);
      
      console.log('🔄 Code generated for runtime execution');
      
    } catch (error) {
      console.error('❌ Error generating code:', error);
      this.generatedCode = `// Error generating code: ${error}`;
    }
  }

  resetWorkspace(): void {
    if (this.workspace) {
      this.workspace.clear();
      this.loadProjectData(); // Reload the project data
      console.log('🔄 Runtime workspace reset');
    }
  }

  copyCode(): void {
    if (this.generatedCode) {
      navigator.clipboard.writeText(this.generatedCode).then(() => {
        console.log('📋 Code copied to clipboard');
        // TODO: Show toast notification
      }).catch(err => {
        console.error('Failed to copy code:', err);
      });
    }
  }

  onTabChange(index: number): void {
    this.selectedTab = index;
    
    if (index === 1 && !this.generatedCode) {
      // Generate code when switching to code tab
      this.generateCode();
    }
  }

  private disposeWorkspace(): void {
    if (this.workspace) {
      this.workspace.dispose();
      this.workspace = null;
    }
  }
}
