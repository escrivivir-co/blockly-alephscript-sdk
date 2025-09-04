import { Component, OnInit, OnDestroy, ViewChild, ElementRef, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as Blockly from 'blockly/core';
import 'blockly/blocks';
import { javascriptGenerator } from 'blockly/javascript';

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

  // Basic toolbox with essential blocks
  private toolbox = {
    "kind": "categoryToolbox",
    "contents": [
      {
        "kind": "category",
        "name": "Logic",
        "contents": [
          {
            "kind": "block",
            "type": "controls_if"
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
          }
        ]
      },
      {
        "kind": "category",
        "name": "Loops",
        "contents": [
          {
            "kind": "block",
            "type": "controls_repeat_ext"
          },
          {
            "kind": "block",
            "type": "controls_whileUntil"
          },
          {
            "kind": "block",
            "type": "controls_for"
          }
        ]
      },
      {
        "kind": "category",
        "name": "Math",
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
          }
        ]
      },
      {
        "kind": "category",
        "name": "Text",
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
            "type": "text_print"
          }
        ]
      },
      {
        "kind": "category",
        "name": "Variables",
        "custom": "VARIABLE"
      },
      {
        "kind": "category",
        "name": "Functions",
        "custom": "PROCEDURE"
      }
    ]
  };

  ngOnInit(): void {
    this.initBlockly();
  }

  ngOnDestroy(): void {
    if (this.workspace) {
      this.workspace.dispose();
    }
  }

  private initBlockly(): void {
    this.workspace = Blockly.inject(this.blocklyDiv.nativeElement, {
      toolbox: this.toolbox,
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