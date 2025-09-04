import { Component, OnInit, OnDestroy, ViewChild, ElementRef, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import * as Blockly from 'blockly/core';
import 'blockly/blocks';
import { javascriptGenerator } from 'blockly/javascript';
import '../blocks/socket-blocks';
import '../blocks/bot-chat-blocks';

@Component({
  selector: 'app-blockly-workspace',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './blockly-workspace.component.html',
  styleUrls: ['./blockly-workspace.component.css']
})
export class BlocklyWorkspaceComponent implements OnInit, OnDestroy {
  @ViewChild('blocklyDiv', { static: true }) blocklyDiv!: ElementRef;
  
  private workspace?: Blockly.WorkspaceSvg;
  @Input() onCodeGenerated?: (code: string) => void;
  private toolboxConfig: any;
  private currentProject: any = null;

  // Advanced professional toolbox with comprehensive blocks
  private toolbox = {
    "kind": "categoryToolbox",
    "contents": [
      {
        "kind": "category",
        "name": "Logic",
        "colour": "#5C81A6",
        "contents": [
          {
            "kind": "block",
            "type": "controls_if"
          },
          {
            "kind": "block",
            "type": "controls_ifelse"
          },
          {
            "kind": "block",
            "type": "logic_compare"
          },
          {
            "kind": "block",
            "type": "logic_operation"
          },
          {
            "kind": "block",
            "type": "logic_negate"
          },
          {
            "kind": "block",
            "type": "logic_boolean"
          },
          {
            "kind": "block",
            "type": "logic_null"
          },
          {
            "kind": "block",
            "type": "logic_ternary"
          }
        ]
      },
      {
        "kind": "category",
        "name": "Loops",
        "colour": "#5CA65C",
        "contents": [
          {
            "kind": "block",
            "type": "controls_repeat_ext"
          },
          {
            "kind": "block",
            "type": "controls_repeat"
          },
          {
            "kind": "block",
            "type": "controls_whileUntil"
          },
          {
            "kind": "block",
            "type": "controls_for"
          },
          {
            "kind": "block",
            "type": "controls_forEach"
          },
          {
            "kind": "block",
            "type": "controls_flow_statements"
          }
        ]
      },
      {
        "kind": "category",
        "name": "Math",
        "colour": "#5C68A6",
        "contents": [
          {
            "kind": "block",
            "type": "math_number"
          },
          {
            "kind": "block",
            "type": "math_arithmetic"
          },
          {
            "kind": "block",
            "type": "math_single"
          },
          {
            "kind": "block",
            "type": "math_trig"
          },
          {
            "kind": "block",
            "type": "math_constant"
          },
          {
            "kind": "block",
            "type": "math_number_property"
          },
          {
            "kind": "block",
            "type": "math_round"
          },
          {
            "kind": "block",
            "type": "math_on_list"
          },
          {
            "kind": "block",
            "type": "math_modulo"
          },
          {
            "kind": "block",
            "type": "math_constrain"
          },
          {
            "kind": "block",
            "type": "math_random_int"
          },
          {
            "kind": "block",
            "type": "math_random_float"
          }
        ]
      },
      {
        "kind": "category",
        "name": "Text",
        "colour": "#5CA68D",
        "contents": [
          {
            "kind": "block",
            "type": "text"
          },
          {
            "kind": "block",
            "type": "text_join"
          },
          {
            "kind": "block",
            "type": "text_append"
          },
          {
            "kind": "block",
            "type": "text_length"
          },
          {
            "kind": "block",
            "type": "text_isEmpty"
          },
          {
            "kind": "block",
            "type": "text_indexOf"
          },
          {
            "kind": "block",
            "type": "text_charAt"
          },
          {
            "kind": "block",
            "type": "text_getSubstring"
          },
          {
            "kind": "block",
            "type": "text_changeCase"
          },
          {
            "kind": "block",
            "type": "text_trim"
          },
          {
            "kind": "block",
            "type": "text_print"
          },
          {
            "kind": "block",
            "type": "text_prompt_ext"
          }
        ]
      },
      {
        "kind": "category",
        "name": "Lists",
        "colour": "#745CA6",
        "contents": [
          {
            "kind": "block",
            "type": "lists_create_with"
          },
          {
            "kind": "block",
            "type": "lists_create_empty"
          },
          {
            "kind": "block",
            "type": "lists_repeat"
          },
          {
            "kind": "block",
            "type": "lists_length"
          },
          {
            "kind": "block",
            "type": "lists_isEmpty"
          },
          {
            "kind": "block",
            "type": "lists_indexOf"
          },
          {
            "kind": "block",
            "type": "lists_getIndex"
          },
          {
            "kind": "block",
            "type": "lists_setIndex"
          },
          {
            "kind": "block",
            "type": "lists_getSublist"
          },
          {
            "kind": "block",
            "type": "lists_split"
          },
          {
            "kind": "block",
            "type": "lists_sort"
          }
        ]
      },
      {
        "kind": "category",
        "name": "Objects",
        "colour": "#A6745C",
        "contents": [
          {
            "kind": "block",
            "type": "variables_set"
          },
          {
            "kind": "block",
            "type": "variables_get"
          }
        ]
      },
      {
        "kind": "category",
        "name": "Console",
        "colour": "#A65C81",
        "contents": [
          {
            "kind": "block",
            "type": "text_print"
          }
        ]
      },
      {
        "kind": "category",
        "name": "Variables",
        "custom": "VARIABLE",
        "colour": "#A65C5C"
      },
      {
        "kind": "category",
        "name": "Functions",
        "custom": "PROCEDURE",
        "colour": "#995BA6"
      }
    ]
  };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadToolboxConfig().then(() => {
      this.initBlockly();
    });
  }

  // Method to be called from main app to load specific project packs
  async switchToProjectPack(projectName: string): Promise<void> {
    try {
      const projectConfig = await this.http.get(`/assets/${projectName}.json`).toPromise();
      await this.loadProjectPack(projectConfig);
    } catch (error) {
      console.error(`❌ Failed to switch to project pack "${projectName}":`, error);
    }
  }

  private async loadToolboxConfig(toolboxFile = 'toolbox-config.json'): Promise<void> {
    try {
      this.toolboxConfig = await this.http.get(`/assets/${toolboxFile}`).toPromise();
      console.log(`📦 Toolbox loaded: ${toolboxFile}`);
    } catch (error) {
      console.warn('Could not load external toolbox config, using default:', error);
      this.toolboxConfig = this.getDefaultToolbox();
    }
  }

  // Load specialized blocks and generators
  async loadCustomBlocks(blocksFile?: string): Promise<void> {
    if (!blocksFile) return;
    
    try {
      console.log(`🔧 Loading custom blocks from ${blocksFile}...`);
      // Custom blocks are already imported - bot-chat-blocks.ts is loaded
      console.log('✅ Custom blocks loaded successfully');
    } catch (error) {
      console.error('❌ Failed to load custom blocks:', error);
    }
  }

  // Load runtime support files
  async loadRuntimeSupport(runtimeFile?: string): Promise<void> {
    if (!runtimeFile) return;
    
    try {
      console.log(`⚙️ Loading runtime support from ${runtimeFile}...`);
      
      // Create script element to load runtime
      const script = document.createElement('script');
      script.src = `/assets/${runtimeFile}`;
      script.onload = () => {
        console.log('✅ Runtime support loaded successfully');
      };
      script.onerror = () => {
        console.error('❌ Failed to load runtime support');
      };
      document.head.appendChild(script);
    } catch (error) {
      console.error('❌ Failed to load runtime support:', error);
    }
  }

  // Load complete project pack (toolbox + blocks + runtime)
  async loadProjectPack(projectConfig: any): Promise<void> {
    try {
      console.log(`🚀 Loading project pack: ${projectConfig.name}`);
      this.currentProject = projectConfig;

      // Load toolbox configuration
      if (projectConfig.toolbox) {
        await this.loadToolboxConfig(projectConfig.toolbox);
      }

      // Load custom blocks
      if (projectConfig.blocks) {
        await this.loadCustomBlocks(projectConfig.blocks);
      }

      // Load runtime support
      if (projectConfig.runtime) {
        await this.loadRuntimeSupport(projectConfig.runtime);
      }

      // Reinitialize Blockly with new toolbox
      if (this.workspace) {
        this.workspace.dispose();
      }
      this.initBlockly();

      // Load workspace if provided
      if (projectConfig.workspace) {
        const workspaceResponse = await this.http.get(`/assets/${projectConfig.workspace}`, { responseType: 'text' }).toPromise();
        this.loadProject(workspaceResponse as string);
      }

      console.log(`✅ Project pack "${projectConfig.name}" loaded successfully`);
    } catch (error) {
      console.error('❌ Failed to load project pack:', error);
    }
  }

  private getDefaultToolbox(): any {
    return this.toolbox; // Fallback to embedded toolbox
  }

  ngOnDestroy(): void {
    if (this.workspace) {
      this.workspace.dispose();
    }
  }

  private initBlockly(): void {
    this.workspace = Blockly.inject(this.blocklyDiv.nativeElement, {
      toolbox: this.toolboxConfig || this.toolbox,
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
      sounds: true,
      oneBasedIndex: true,
      zoom: {
        controls: true,
        wheel: true,
        startScale: 1.0,
        maxScale: 3,
        minScale: 0.3,
        scaleSpeed: 1.2
      }
    });

    // Listen for changes to generate code
    this.workspace.addChangeListener(() => {
      if (this.onCodeGenerated) {
        const code = this.generateJavaScript();
        this.onCodeGenerated(code);
      }
    });
  }

  generateJavaScript(): string {
    if (this.workspace) {
      return javascriptGenerator.workspaceToCode(this.workspace);
    }
    return '';
  }

  loadProject(projectXml: string): void {
    if (this.workspace) {
      try {
        const xml = Blockly.utils.xml.textToDom(projectXml);
        Blockly.Xml.domToWorkspace(xml, this.workspace);
      } catch (error) {
        console.error('Error loading project:', error);
      }
    }
  }

  saveProject(): string {
    if (this.workspace) {
      const xml = Blockly.Xml.workspaceToDom(this.workspace);
      return Blockly.utils.xml.domToText(xml);
    }
    return '';
  }

  clearWorkspace(): void {
    if (this.workspace) {
      this.workspace.clear();
    }
  }
}