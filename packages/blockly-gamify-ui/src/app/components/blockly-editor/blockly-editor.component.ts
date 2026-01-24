import { Component, OnInit, OnDestroy, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import * as Blockly from 'blockly';
import { javascriptGenerator } from 'blockly/javascript';

// Import MCP Mesh SDK blocks and generators
import { 
  registerAllBlocks as registerMCPMeshBlocks,
  registerMCPMeshGenerators,
  MCP_SERVER_CATALOG
} from 'blockly-mcp-mesh-sdk-blocks';

// Import AAIA Agents blocks and generators
import {
  registerAllBlocks as registerAAIABlocks,
  registerAAIAGenerators,
  AAIA_TOOLBOX,
  APP_CATALOG as AAIA_APP_CATALOG
} from 'blockly-aaia-agents-blocks';

// Import Prolog Editor blocks and generators
import {
  registerPrologBlocks,
  prologToolboxConfig
} from 'blockly-prolog-editor-blocks';

// Don't import AlephScript blocks directly to avoid auto-registration issues
import { BlocklyProjectService } from '../../services/blockly-project.service';
import { NavigationService } from '../../services/navigation.service';
import { BlocklyProject, BlocklyWorkspaceData } from '../../models/interfaces';

@Component({
  selector: 'app-blockly-editor',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatSidenavModule,
    MatMenuModule,
    MatDividerModule
  ],
  template: `
    <div class="blockly-editor-container">
      <!-- Toolbar -->
      <mat-toolbar class="editor-toolbar" color="primary">
        <button mat-icon-button (click)="goBack()">
          <mat-icon>arrow_back</mat-icon>
        </button>
        <span class="project-name">{{ currentProject?.name || 'Blockly Editor' }}</span>
        <span class="toolbar-spacer"></span>
        
        <button mat-button [matMenuTriggerFor]="fileMenu">
          <mat-icon>folder</mat-icon>
          File
        </button>
        <mat-menu #fileMenu="matMenu">
          <button mat-menu-item (click)="saveProject()">
            <mat-icon>save</mat-icon>
            <span>Save</span>
          </button>
          <button mat-menu-item (click)="exportProject()">
            <mat-icon>download</mat-icon>
            <span>Export</span>
          </button>
          <mat-divider></mat-divider>
          <button mat-menu-item (click)="importProject()">
            <mat-icon>upload</mat-icon>
            <span>Import</span>
          </button>
        </mat-menu>

        <button mat-button (click)="generateCode()">
          <mat-icon>code</mat-icon>
          Generate
        </button>

        <button mat-button (click)="runCode()" [disabled]="!generatedCode">
          <mat-icon>play_arrow</mat-icon>
          Run
        </button>
      </mat-toolbar>

      <!-- Main content -->
      <div class="editor-content">
        <mat-sidenav-container class="sidenav-container">
          <!-- Toolbox Sidebar -->
          <mat-sidenav mode="side" opened class="toolbox-sidenav">
            <div class="toolbox-header">
              <h3>Toolbox</h3>
            </div>
            <div class="toolbox-content">
              <!-- Blockly toolbox will be injected here -->
            </div>
          </mat-sidenav>

          <!-- Blockly Workspace -->
          <mat-sidenav-content>
            <div class="workspace-container">
              <div #blocklyDiv class="blockly-workspace"></div>
            </div>
          </mat-sidenav-content>

          <!-- Code Output Sidebar -->
          <mat-sidenav mode="side" position="end" [opened]="showCodePanel" class="code-sidenav">
            <div class="code-header">
              <h3>Generated Code</h3>
              <button mat-icon-button (click)="toggleCodePanel()">
                <mat-icon>close</mat-icon>
              </button>
            </div>
            <div class="code-content">
              <pre><code>{{ generatedCode || 'No code generated yet...' }}</code></pre>
            </div>
          </mat-sidenav>
        </mat-sidenav-container>
      </div>

      <!-- Status Bar -->
      <div class="status-bar">
        <span>Blocks: {{ blockCount }}</span>
        <span>Project: {{ currentProject?.status || 'inactive' }}</span>
        <span *ngIf="lastSaved">Last saved: {{ lastSaved | date:'short' }}</span>
      </div>
    </div>
  `,
  styles: [`
    .blockly-editor-container {
      display: flex;
      flex-direction: column;
      height: 100vh;
    }

    .editor-toolbar {
      flex-shrink: 0;
      z-index: 1000;
    }

    .project-name {
      font-weight: 500;
      margin-left: 16px;
    }

    .toolbar-spacer {
      flex: 1 1 auto;
    }

    .editor-content {
      flex: 1;
      overflow: hidden;
    }

    .sidenav-container {
      height: 100%;
    }

    .toolbox-sidenav {
      width: 280px;
      background-color: #f5f5f5;
      border-right: 1px solid #ddd;
    }

    .toolbox-header {
      padding: 16px;
      border-bottom: 1px solid #ddd;
      background-color: #fff;
    }

    .toolbox-header h3 {
      margin: 0;
      font-size: 16px;
      font-weight: 500;
    }

    .toolbox-content {
      padding: 16px;
    }

    .workspace-container {
      height: 100%;
      position: relative;
    }

    .blockly-workspace {
      height: 100%;
      width: 100%;
    }

    .code-sidenav {
      width: 400px;
      background-color: #1e1e1e;
      color: #fff;
    }

    .code-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px;
      border-bottom: 1px solid #333;
      background-color: #2d2d2d;
    }

    .code-header h3 {
      margin: 0;
      font-size: 16px;
      font-weight: 500;
    }

    .code-header button {
      color: #fff;
    }

    .code-content {
      padding: 16px;
      height: calc(100% - 60px);
      overflow: auto;
    }

    .code-content pre {
      margin: 0;
      white-space: pre-wrap;
      word-wrap: break-word;
      font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
      font-size: 12px;
      line-height: 1.5;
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

    @media (max-width: 768px) {
      .toolbox-sidenav {
        width: 240px;
      }
      
      .code-sidenav {
        width: 100%;
      }
    }
  `]
})
export class BlocklyEditorComponent implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('blocklyDiv') blocklyDiv!: ElementRef;
  
  currentProject: BlocklyProject | null = null;
  blockCount = 0;
  generatedCode = '';
  lastSaved: Date | null = null;
  showCodePanel = false;
  
  private workspace: Blockly.WorkspaceSvg | null = null;
  
  private destroy$ = new Subject<void>();
  
  // AlephScript Toolbox Configuration with all blocks
  private toolboxConfig = {
    kind: 'categoryToolbox',
    contents: [
      {
        kind: 'category',
        name: 'Logic',
        colour: '%{BKY_LOGIC_HUE}',
        contents: [
          { kind: 'block', type: 'controls_if' },
          { kind: 'block', type: 'logic_compare' },
          { kind: 'block', type: 'logic_operation' },
          { kind: 'block', type: 'logic_negate' },
          { kind: 'block', type: 'logic_boolean' },
          { kind: 'block', type: 'logic_null' }
        ]
      },
      {
        kind: 'category',
        name: 'Loops',
        colour: '%{BKY_LOOPS_HUE}',
        contents: [
          { kind: 'block', type: 'controls_repeat_ext' },
          { kind: 'block', type: 'controls_whileUntil' },
          { kind: 'block', type: 'controls_for' },
          { kind: 'block', type: 'controls_forEach' }
        ]
      },
      {
        kind: 'category',
        name: 'Math',
        colour: '%{BKY_MATH_HUE}',
        contents: [
          { kind: 'block', type: 'math_number' },
          { kind: 'block', type: 'math_arithmetic' },
          { kind: 'block', type: 'math_single' },
          { kind: 'block', type: 'math_trig' },
          { kind: 'block', type: 'math_constant' }
        ]
      },
      {
        kind: 'category',
        name: 'Text',
        colour: '%{BKY_TEXTS_HUE}',
        contents: [
          { kind: 'block', type: 'text' },
          { kind: 'block', type: 'text_join' },
          { kind: 'block', type: 'text_append' },
          { kind: 'block', type: 'text_length' },
          { kind: 'block', type: 'text_isEmpty' }
        ]
      },
      {
        kind: 'category',
        name: 'Lists',
        colour: '%{BKY_LISTS_HUE}',
        contents: [
          { kind: 'block', type: 'lists_create_with' },
          { kind: 'block', type: 'lists_create_empty' },
          { kind: 'block', type: 'lists_repeat' },
          { kind: 'block', type: 'lists_length' },
          { kind: 'block', type: 'lists_isEmpty' }
        ]
      },
      {
        kind: 'category',
        name: 'Variables',
        colour: '%{BKY_VARIABLES_HUE}',
        custom: 'VARIABLE'
      },
      {
        kind: 'category',
        name: 'Functions',
        colour: '%{BKY_PROCEDURES_HUE}',
        custom: 'PROCEDURE'
      },
      {
        kind: 'sep'
      },
      {
        kind: 'category',
        name: '🤖 AlephScript Bot',
        colour: '#4CAF50',
        contents: [
          { kind: 'block', type: 'alephscript_bot' }
        ]
      },
      {
        kind: 'category',
        name: '📡 AlephScript Channels',
        colour: '#2196F3',
        contents: [
          { kind: 'block', type: 'alephscript_channel' }
        ]
      },
      {
        kind: 'category',
        name: '📨 AlephScript Messages',
        colour: '#FF9800',
        contents: [
          { kind: 'block', type: 'alephscript_message' }
        ]
      },
      {
        kind: 'category',
        name: '🎭 AlephScript Orchestrator',
        colour: '#9C27B0',
        contents: [
          { kind: 'block', type: 'alephscript_orchestrator' }
        ]
      },
      {
        kind: 'category',
        name: '🏠 AlephScript Rooms',
        colour: '#607D8B',
        contents: [
          { kind: 'block', type: 'alephscript_room' }
        ]
      },
      {
        kind: 'category',
        name: '🎨 AlephScript Format',
        colour: '#795548',
        contents: [
          { kind: 'block', type: 'alephscript_format' }
        ]
      },
      {
        kind: 'sep'
      },
      // MCP Mesh SDK Categories
      {
        kind: 'category',
        name: '🚀 MCP Launcher',
        colour: '#4CAF50',
        contents: [
          { kind: 'block', type: 'mcp_launch_server' },
          { kind: 'block', type: 'mcp_stop_server' },
          { kind: 'block', type: 'mcp_restart_server' },
          { kind: 'block', type: 'mcp_launch_all_servers' },
          { kind: 'block', type: 'mcp_launch_server_with_config' }
        ]
      },
      {
        kind: 'category',
        name: '📦 MCP Servers',
        colour: '#2196F3',
        contents: [
          { kind: 'block', type: 'mcp_server' },
          { kind: 'block', type: 'mcp_server_devops' },
          { kind: 'block', type: 'mcp_server_prolog' },
          { kind: 'block', type: 'mcp_server_aaia' },
          { kind: 'block', type: 'mcp_server_typed_prompt' },
          { kind: 'block', type: 'mcp_server_id' },
          { kind: 'block', type: 'mcp_server_list' }
        ]
      },
      {
        kind: 'category',
        name: '💚 MCP Health',
        colour: '#8BC34A',
        contents: [
          { kind: 'block', type: 'mcp_health_check' },
          { kind: 'block', type: 'mcp_health_check_all' },
          { kind: 'block', type: 'mcp_get_status' },
          { kind: 'block', type: 'mcp_status_property' },
          { kind: 'block', type: 'mcp_wait_ready' },
          { kind: 'block', type: 'mcp_is_running' }
        ]
      },
      {
        kind: 'category',
        name: '🎬 MCP Scenes',
        colour: '#E91E63',
        contents: [
          { kind: 'block', type: 'mcp_scene' },
          { kind: 'block', type: 'mcp_scene_step' },
          { kind: 'block', type: 'mcp_parallel' },
          { kind: 'block', type: 'mcp_sequential' },
          { kind: 'block', type: 'mcp_scene_condition' },
          { kind: 'block', type: 'mcp_delay' },
          { kind: 'block', type: 'mcp_log' },
          { kind: 'block', type: 'mcp_retry' }
        ]
      },
      {
        kind: 'category',
        name: '🔌 MCP Ports',
        colour: '#FF5722',
        contents: [
          { kind: 'block', type: 'mcp_check_port' },
          { kind: 'block', type: 'mcp_check_port_details' },
          { kind: 'block', type: 'mcp_port_number' },
          { kind: 'block', type: 'mcp_server_default_port' },
          { kind: 'block', type: 'mcp_find_available_port' },
          { kind: 'block', type: 'mcp_port_range' }
        ]
      },
      {
        kind: 'category',
        name: '⚙️ MCP Config',
        colour: '#607D8B',
        contents: [
          { kind: 'block', type: 'mcp_server_config' },
          { kind: 'block', type: 'mcp_generate_vscode_config' },
          { kind: 'block', type: 'mcp_env_var' },
          { kind: 'block', type: 'mcp_env_map' },
          { kind: 'block', type: 'mcp_launcher_url' },
          { kind: 'block', type: 'mcp_health_check_interval' },
          { kind: 'block', type: 'mcp_command_args' }
        ]
      },
      {
        kind: 'sep'
      },
      // AAIA Autonomous Agent Categories
      {
        kind: 'category',
        name: '🚀 AAIA Sessions',
        colour: '#4CAF50',
        contents: [
          { kind: 'block', type: 'aaia_create_session' },
          { kind: 'block', type: 'aaia_destroy_session' },
          { kind: 'block', type: 'aaia_list_sessions' },
          { kind: 'block', type: 'aaia_get_session' },
          { kind: 'block', type: 'aaia_session_id' },
          { kind: 'block', type: 'aaia_session_property' },
          { kind: 'block', type: 'aaia_with_session' }
        ]
      },
      {
        kind: 'category',
        name: '🤖 AAIA FIAs',
        colour: '#2196F3',
        contents: [
          { kind: 'block', type: 'aaia_list_fias' },
          { kind: 'block', type: 'aaia_get_fia' },
          { kind: 'block', type: 'aaia_step_fia' },
          { kind: 'block', type: 'aaia_set_fia_state' },
          { kind: 'block', type: 'aaia_fia_index' },
          { kind: 'block', type: 'aaia_fia_property' },
          { kind: 'block', type: 'aaia_for_each_fia' },
          { kind: 'block', type: 'aaia_play_all_fias' },
          { kind: 'block', type: 'aaia_pause_all_fias' },
          { kind: 'block', type: 'aaia_stop_all_fias' }
        ]
      },
      {
        kind: 'category',
        name: '🌍 AAIA Mundo',
        colour: '#9C27B0',
        contents: [
          { kind: 'block', type: 'aaia_query_mundo' },
          { kind: 'block', type: 'aaia_send_percepto' },
          { kind: 'block', type: 'aaia_percepto_type' },
          { kind: 'block', type: 'aaia_create_payload' },
          { kind: 'block', type: 'aaia_mundo_property' },
          { kind: 'block', type: 'aaia_get_entity' },
          { kind: 'block', type: 'aaia_list_entities' },
          { kind: 'block', type: 'aaia_check_context' },
          { kind: 'block', type: 'aaia_get_context_value' }
        ]
      },
      {
        kind: 'category',
        name: '📡 AAIA Events',
        colour: '#FF9800',
        contents: [
          { kind: 'block', type: 'aaia_on_fia_step' },
          { kind: 'block', type: 'aaia_on_percepto' },
          { kind: 'block', type: 'aaia_on_eferencia' },
          { kind: 'block', type: 'aaia_on_mundo_state' },
          { kind: 'block', type: 'aaia_on_session_created' },
          { kind: 'block', type: 'aaia_on_session_destroyed' },
          { kind: 'block', type: 'aaia_event_data' },
          { kind: 'block', type: 'aaia_join_room' },
          { kind: 'block', type: 'aaia_leave_room' },
          { kind: 'block', type: 'aaia_remove_listener' }
        ]
      },
      {
        kind: 'category',
        name: '🎬 AAIA Orchestration',
        colour: '#E91E63',
        contents: [
          { kind: 'block', type: 'aaia_agent_scenario' },
          { kind: 'block', type: 'aaia_cognitive_cycle' },
          { kind: 'block', type: 'aaia_parallel_agents' },
          { kind: 'block', type: 'aaia_until_condition' },
          { kind: 'block', type: 'aaia_checkpoint' },
          { kind: 'block', type: 'aaia_restore_checkpoint' },
          { kind: 'block', type: 'aaia_wait_for_event' },
          { kind: 'block', type: 'aaia_delay' },
          { kind: 'block', type: 'aaia_log_agent_state' },
          { kind: 'block', type: 'aaia_assert_agent_state' }
        ]
      },
      {
        kind: 'sep'
      },
      // Prolog Editor Categories
      {
        kind: 'category',
        name: '🔮 Prolog Sessions',
        colour: '#00BCD4',
        contents: [
          { kind: 'block', type: 'prolog_create_session' },
          { kind: 'block', type: 'prolog_create_session_simple' },
          { kind: 'block', type: 'prolog_list_sessions' },
          { kind: 'block', type: 'prolog_destroy_session' },
          { kind: 'block', type: 'prolog_get_session_resource' },
          { kind: 'block', type: 'prolog_session_lifecycle' }
        ]
      },
      {
        kind: 'category',
        name: '🔍 Prolog Queries',
        colour: '#3F51B5',
        contents: [
          { kind: 'block', type: 'prolog_query' },
          { kind: 'block', type: 'prolog_query_with_limit' },
          { kind: 'block', type: 'prolog_assert_fact' },
          { kind: 'block', type: 'prolog_retract_fact' },
          { kind: 'block', type: 'prolog_query_all' },
          { kind: 'block', type: 'prolog_query_once' },
          { kind: 'block', type: 'prolog_decidir_accion' },
          { kind: 'block', type: 'prolog_bindings_extractor' }
        ]
      },
      {
        kind: 'category',
        name: '📚 Prolog Knowledge Base',
        colour: '#8BC34A',
        contents: [
          { kind: 'block', type: 'prolog_consult_file' },
          { kind: 'block', type: 'prolog_consult_brain' },
          { kind: 'block', type: 'prolog_load_rules_from_db' },
          { kind: 'block', type: 'prolog_save_rule_to_db' },
          { kind: 'block', type: 'prolog_get_rules_resource' },
          { kind: 'block', type: 'prolog_load_knowledge_base' },
          { kind: 'block', type: 'prolog_export_rules' },
          { kind: 'block', type: 'prolog_clear_knowledge_base' }
        ]
      },
      {
        kind: 'category',
        name: '📋 Prolog Templates',
        colour: '#FF9800',
        contents: [
          { kind: 'block', type: 'prolog_get_templates' },
          { kind: 'block', type: 'prolog_get_template_content' },
          { kind: 'block', type: 'prolog_list_sdk_templates' },
          { kind: 'block', type: 'prolog_get_sdk_template_content' },
          { kind: 'block', type: 'prolog_get_templates_resource' },
          { kind: 'block', type: 'prolog_get_sdk_resource' },
          { kind: 'block', type: 'prolog_template_dropdown' },
          { kind: 'block', type: 'prolog_use_template' }
        ]
      },
      {
        kind: 'category',
        name: '📡 Prolog Telemetry/IoT',
        colour: '#E91E63',
        contents: [
          { kind: 'block', type: 'prolog_get_telemetry_status' },
          { kind: 'block', type: 'prolog_get_telemetry_resource' },
          { kind: 'block', type: 'prolog_sensor_type_dropdown' },
          { kind: 'block', type: 'prolog_sbr_reasoning' },
          { kind: 'block', type: 'prolog_telemetry_to_facts' },
          { kind: 'block', type: 'prolog_telemetry_check_prompt' },
          { kind: 'block', type: 'prolog_iot_event_handler' },
          { kind: 'block', type: 'prolog_telemetry_threshold' }
        ]
      }
    ]
  };  constructor(
    private projectService: BlocklyProjectService,
    private navigationService: NavigationService
  ) {}

  ngOnInit(): void {
    this.subscribeToCurrentProject();
    // AlephScript blocks will be registered when Blockly initializes
  }

  ngAfterViewInit(): void {
    setTimeout(() => this.initializeBlockly(), 100);
  }

  ngOnDestroy(): void {
    if (this.workspace) {
      this.workspace.dispose();
    }
    this.destroy$.next();
    this.destroy$.complete();
  }

  private subscribeToCurrentProject(): void {
    this.projectService.getCurrentProject()
      .pipe(takeUntil(this.destroy$))
      .subscribe(project => {
        this.currentProject = project;
        if (project && this.workspace) {
          this.loadProjectWorkspace();
        }
      });
  }

  private registerAlephScriptBlocks(): void {
    // Ensure Blockly is available globally for external packages
    (globalThis as any).Blockly = Blockly;

    // Register MCP Mesh SDK blocks first
    registerMCPMeshBlocks();
    
    // Register MCP Mesh SDK generators
    registerMCPMeshGenerators(javascriptGenerator);
    
    // Register AAIA Agents blocks
    registerAAIABlocks();
    
    // Register AAIA Agents generators
    registerAAIAGenerators(javascriptGenerator);
    
    // Register Prolog Editor blocks and generators
    registerPrologBlocks();
    
    // Register basic AlephScript blocks
    (Blockly as any).Blocks['alephscript_bot'] = {
      init: function() {
        this.appendDummyInput()
          .appendField("🤖 AlephScript Bot")
          .appendField(new (Blockly as any).FieldTextInput("MyBot"), "BOT_NAME");
        this.appendStatementInput("ACTIONS")
          .setCheck(null)
          .appendField("actions");
        this.setColour(120);
        this.setTooltip("Create an AlephScript bot");
        this.setHelpUrl("");
      }
    };

    (Blockly as any).Blocks['alephscript_channel'] = {
      init: function() {
        this.appendDummyInput()
          .appendField("📡 Channel")
          .appendField(new (Blockly as any).FieldTextInput("general"), "CHANNEL_NAME");
        this.appendStatementInput("MESSAGES")
          .setCheck(null)
          .appendField("handle messages");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(210);
        this.setTooltip("Handle messages from a specific channel");
        this.setHelpUrl("");
      }
    };

    (Blockly as any).Blocks['alephscript_message'] = {
      init: function() {
        this.appendValueInput("MESSAGE")
          .setCheck("String")
          .appendField("📨 Send message");
        this.appendValueInput("CHANNEL")
          .setCheck("String")
          .appendField("to channel");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(300);
        this.setTooltip("Send a message to a channel");
        this.setHelpUrl("");
      }
    };

    (Blockly as any).Blocks['alephscript_orchestrator'] = {
      init: function() {
        this.appendDummyInput()
          .appendField("🎭 Orchestrator")
          .appendField(new (Blockly as any).FieldTextInput("MainOrchestrator"), "ORCHESTRATOR_NAME");
        this.appendStatementInput("PROCESSES")
          .setCheck(null)
          .appendField("manage processes");
        this.setColour(45);
        this.setTooltip("Create an AlephScript orchestrator");
        this.setHelpUrl("");
      }
    };

    (Blockly as any).Blocks['alephscript_room'] = {
      init: function() {
        this.appendDummyInput()
          .appendField("🏠 Room")
          .appendField(new (Blockly as any).FieldTextInput("lobby"), "ROOM_NAME");
        this.appendStatementInput("EVENTS")
          .setCheck(null)
          .appendField("handle events");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(160);
        this.setTooltip("Handle events in a specific room");
        this.setHelpUrl("");
      }
    };

    (Blockly as any).Blocks['alephscript_format'] = {
      init: function() {
        this.appendValueInput("INPUT")
          .setCheck(null)
          .appendField("🎨 Format");
        this.appendDummyInput()
          .appendField("as")
          .appendField(new (Blockly as any).FieldDropdown([
            ["JSON", "JSON"],
            ["XML", "XML"],
            ["Plain Text", "TEXT"],
            ["Markdown", "MARKDOWN"]
          ]), "FORMAT_TYPE");
        this.setOutput(true, "String");
        this.setColour(230);
        this.setTooltip("Format data in different formats");
        this.setHelpUrl("");
      }
    };

    // Register JavaScript generators
    this.registerAlephScriptGenerators();
  }

  private registerAlephScriptGenerators(): void {
    javascriptGenerator.forBlock['alephscript_bot'] = function(block: any, generator: any) {
      const botName = block.getFieldValue('BOT_NAME');
      const actions = generator.statementToCode(block, 'ACTIONS');
      const code = `// AlephScript Bot: ${botName}\n` +
                  `const ${botName} = new AlephScriptBot('${botName}');\n` +
                  `${actions}\n` +
                  `${botName}.start();\n`;
      return code;
    };

    javascriptGenerator.forBlock['alephscript_channel'] = function(block: any, generator: any) {
      const channelName = block.getFieldValue('CHANNEL_NAME');
      const messages = generator.statementToCode(block, 'MESSAGES');
      const code = `// Handle channel: ${channelName}\n` +
                  `bot.onChannel('${channelName}', function(message) {\n` +
                  `${messages}` +
                  `});\n`;
      return code;
    };

    javascriptGenerator.forBlock['alephscript_message'] = function(block: any, generator: any) {
      const message = generator.valueToCode(block, 'MESSAGE', generator.ORDER_ATOMIC) || "''";
      const channel = generator.valueToCode(block, 'CHANNEL', generator.ORDER_ATOMIC) || "''";
      const code = `bot.sendMessage(${message}, ${channel});\n`;
      return code;
    };

    javascriptGenerator.forBlock['alephscript_orchestrator'] = function(block: any, generator: any) {
      const orchestratorName = block.getFieldValue('ORCHESTRATOR_NAME');
      const processes = generator.statementToCode(block, 'PROCESSES');
      const code = `// AlephScript Orchestrator: ${orchestratorName}\n` +
                  `const ${orchestratorName} = new AlephScriptOrchestrator('${orchestratorName}');\n` +
                  `${processes}\n` +
                  `${orchestratorName}.start();\n`;
      return code;
    };

    javascriptGenerator.forBlock['alephscript_room'] = function(block: any, generator: any) {
      const roomName = block.getFieldValue('ROOM_NAME');
      const events = generator.statementToCode(block, 'EVENTS');
      const code = `// Handle room: ${roomName}\n` +
                  `bot.joinRoom('${roomName}');\n` +
                  `bot.onRoomEvent('${roomName}', function(event) {\n` +
                  `${events}` +
                  `});\n`;
      return code;
    };

    javascriptGenerator.forBlock['alephscript_format'] = function(block: any, generator: any) {
      const input = generator.valueToCode(block, 'INPUT', generator.ORDER_ATOMIC) || '""';
      const formatType = block.getFieldValue('FORMAT_TYPE');
      const code = `AlephScript.format(${input}, '${formatType}')`;
      return [code, generator.ORDER_FUNCTION_CALL];
    };
  }

  private initializeBlockly(): void {
    if (!this.blocklyDiv) {
      console.error('Blockly div not found');
      return;
    }

    // First register AlephScript blocks before initializing workspace
    this.registerAlephScriptBlocks();

    this.workspace = Blockly.inject(this.blocklyDiv.nativeElement, {
      toolbox: this.toolboxConfig,
      collapse: true,
      comments: true,
      disable: true,
      maxBlocks: Infinity,
      trashcan: true,
      horizontalLayout: false,
      toolboxPosition: 'start',
      css: true,
      media: 'https://unpkg.com/blockly/media/',
      rtl: false,
      scrollbars: true,
      sounds: true,
      oneBasedIndex: true,
      grid: {
        spacing: 25,
        length: 3,
        colour: '#ccc',
        snap: true
      },
      zoom: {
        controls: true,
        wheel: true,
        startScale: 1.0,
        maxScale: 3,
        minScale: 0.3,
        scaleSpeed: 1.2
      }
    });

    // Add workspace change listener
    this.workspace.addChangeListener(this.onWorkspaceChange.bind(this));

    // Load current project if available
    if (this.currentProject) {
      this.loadProjectWorkspace();
    }
  }

  private onWorkspaceChange(): void {
    if (!this.workspace) return;
    
    this.blockCount = this.workspace.getAllBlocks().length;
    
    // Auto-save if enabled
    const autoSave = localStorage.getItem('blockly-auto-save') === 'true';
    if (autoSave && this.currentProject) {
      this.saveProject();
    }
  }

  private loadProjectWorkspace(): void {
    if (!this.workspace || !this.currentProject?.workspace) return;

    try {
      if (this.currentProject.workspace.xml) {
        const xml = Blockly.utils.xml.textToDom(this.currentProject.workspace.xml);
        Blockly.Xml.domToWorkspace(xml, this.workspace);
      }
    } catch (error) {
      console.error('Error loading workspace:', error);
    }
  }

  saveProject(): void {
    if (!this.workspace || !this.currentProject) return;

    try {
      const xml = Blockly.Xml.workspaceToDom(this.workspace);
      const xmlText = Blockly.Xml.domToText(xml);
      
      const workspaceData: BlocklyWorkspaceData = {
        xml: xmlText,
        json: JSON.stringify({ blocks: this.workspace.getAllBlocks().length }),
        javascript: this.generatedCode
      };

      this.projectService.saveWorkspace(this.currentProject.id, workspaceData);
      this.lastSaved = new Date();
      
    } catch (error) {
      console.error('Error saving project:', error);
    }
  }

  generateCode(): void {
    if (!this.workspace) return;

    try {
      this.generatedCode = javascriptGenerator.workspaceToCode(this.workspace);
      this.showCodePanel = true;
    } catch (error) {
      console.error('Error generating code:', error);
      this.generatedCode = '// Error generating code: ' + error;
    }
  }

  runCode(): void {
    if (!this.generatedCode) {
      this.generateCode();
    }
    
    // For now, just log the code
    console.log('Generated Code:', this.generatedCode);
    alert('Code execution would happen here. Check the console for generated code.');
  }

  exportProject(): void {
    if (!this.currentProject) return;
    
    const format = prompt('Export format (xml, json, javascript):', 'xml');
    if (format && ['xml', 'json', 'javascript'].includes(format)) {
      const content = this.projectService.exportProject(this.currentProject.id, { 
        format: format as any 
      });
      
      if (content) {
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${this.currentProject.name}.${format}`;
        a.click();
        URL.revokeObjectURL(url);
      }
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
          try {
            if (file.name.endsWith('.xml') && this.workspace) {
              const xml = Blockly.utils.xml.textToDom(content);
              Blockly.Xml.domToWorkspace(xml, this.workspace);
              this.saveProject();
            }
          } catch (error) {
            console.error('Error importing file:', error);
            alert('Error importing file. Please check the format.');
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  }

  toggleCodePanel(): void {
    this.showCodePanel = !this.showCodePanel;
  }

  goBack(): void {
    this.projectService.setCurrentProject(null);
    this.navigationService.navigateToProjectList();
  }
}
