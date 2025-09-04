import { Component, OnInit, OnDestroy, ViewChild, ElementRef, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as monaco from 'monaco-editor';
import { Subject } from 'rxjs';
import { DebugPanelComponent } from '../debug/debug-panel.component';

export interface CodeExecutionResult {
  result?: any;
  error?: any;
  output: string[];
  executionTime?: number;
}

export interface CodeError {
  line: number;
  message: string;
  severity: string;
}

@Component({
  selector: 'app-monaco-editor',
  standalone: true,
  imports: [CommonModule, DebugPanelComponent],
  templateUrl: './monaco-editor.component.html',
  styleUrls: ['./monaco-editor.component.css']
})
export class MonacoEditorComponent implements OnInit, OnDestroy {
  @ViewChild('editorContainer', { static: true }) editorContainer!: ElementRef;
  @Input() code: string = '';
  @Input() language: string = 'javascript';
  @Input() readOnly: boolean = false;
  @Output() codeChange = new EventEmitter<string>();
  @Output() codeError = new EventEmitter<CodeError>();
  @Output() codeExecution = new EventEmitter<CodeExecutionResult>();
  
  private editor?: monaco.editor.IStandaloneCodeEditor;
  private destroy$ = new Subject<void>();
  private consoleOutput: string[] = [];
  private originalConsole = {
    log: console.log,
    error: console.error,
    warn: console.warn,
    info: console.info
  };

  // UI state properties
  showExecutionResults = false;
  lastExecution?: CodeExecutionResult;
  cursorPosition?: { line: number; column: number };
  
  // Debug functionality
  showDebugPanel = false;
  debugBreakpoints: Set<number> = new Set();
  debugDecorations: string[] = [];

  ngOnInit(): void {
    this.initMonaco();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.restoreConsole();
    if (this.editor) {
      this.editor.dispose();
    }
  }

  private initMonaco(): void {
    // Configure advanced themes
    monaco.editor.defineTheme('professional-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '6A9955' },
        { token: 'keyword', foreground: '569CD6' },
        { token: 'string', foreground: 'CE9178' },
        { token: 'number', foreground: 'B5CEA8' },
        { token: 'regexp', foreground: 'D16969' },
        { token: 'type', foreground: '4EC9B0' },
        { token: 'function', foreground: 'DCDCAA' },
        { token: 'variable', foreground: '9CDCFE' }
      ],
      colors: {
        'editor.background': '#1E1E1E',
        'editor.foreground': '#D4D4D4',
        'editorLineNumber.foreground': '#858585',
        'editor.selectionBackground': '#264F78',
        'editor.inactiveSelectionBackground': '#3A3D41',
        'editorCursor.foreground': '#AEAFAD',
        'editor.lineHighlightBackground': '#2A2D2E',
        'editorGutter.background': '#1E1E1E',
        'editorWhitespace.foreground': '#404040',
        'editorIndentGuide.background': '#404040',
        'editorRuler.foreground': '#5A5A5A'
      }
    });

    monaco.editor.defineTheme('professional-light', {
      base: 'vs',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '008000' },
        { token: 'keyword', foreground: '0000FF' },
        { token: 'string', foreground: 'A31515' },
        { token: 'number', foreground: '098658' },
        { token: 'regexp', foreground: 'D16969' },
        { token: 'type', foreground: '267F99' },
        { token: 'function', foreground: '795E26' },
        { token: 'variable', foreground: '001080' }
      ],
      colors: {
        'editor.background': '#FFFFFF',
        'editor.foreground': '#000000',
        'editorLineNumber.foreground': '#237893',
        'editor.selectionBackground': '#ADD6FF',
        'editor.inactiveSelectionBackground': '#E5EBF1'
      }
    });

    // Enhanced editor configuration
    this.editor = monaco.editor.create(this.editorContainer.nativeElement, {
      value: this.code,
      language: this.language,
      theme: 'professional-dark',
      readOnly: this.readOnly,
      automaticLayout: true,
      minimap: { 
        enabled: true,
        renderCharacters: false,
        maxColumn: 120
      },
      fontSize: 14,
      fontFamily: 'JetBrains Mono, Monaco, Consolas, "Courier New", monospace',
      lineNumbers: 'on',
      roundedSelection: false,
      scrollBeyondLastLine: false,
      wordWrap: 'on',
      folding: true,
      foldingHighlight: true,
      showFoldingControls: 'always',
      lineDecorationsWidth: 10,
      lineNumbersMinChars: 3,
      glyphMargin: true,
      fixedOverflowWidgets: true,
      // Enhanced suggestions
      suggest: {
        showMethods: true,
        showFunctions: true,
        showConstructors: true,
        showFields: true,
        showVariables: true,
        showClasses: true,
        showStructs: true,
        showInterfaces: true,
        showModules: true,
        showProperties: true,
        showEvents: true,
        showOperators: true,
        showUnits: true,
        showValues: true,
        showConstants: true,
        showEnums: true,
        showEnumMembers: true,
        showKeywords: true,
        showColors: true,
        showFiles: true,
        showReferences: true,
        showFolders: true,
        showTypeParameters: true,
        showSnippets: true,
        filterGraceful: true,
        snippetsPreventQuickSuggestions: false
      },
      // Enhanced editing features
      quickSuggestions: {
        other: true,
        comments: false,
        strings: false
      },
      quickSuggestionsDelay: 10,
      parameterHints: {
        enabled: true,
        cycle: true
      },
      autoIndent: 'full',
      formatOnPaste: true,
      formatOnType: true,
      dragAndDrop: true,
      links: true,
      colorDecorators: true,
      contextmenu: true,
      mouseWheelZoom: true,
      multiCursorMergeOverlapping: true,
      accessibilitySupport: 'auto'
    });

    // Enhanced change listener with debouncing
    let timeout: any;
    this.editor.onDidChangeModelContent(() => {
      if (this.editor && !this.readOnly) {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
          const value = this.editor!.getValue();
          this.codeChange.emit(value);
          this.validateCode(value);
        }, 300);
      }
    });

    // Add keyboard shortcuts
    this.addKeyboardShortcuts();

    // Enable code validation
    this.setupCodeValidation();

    // Track cursor position
    this.editor.onDidChangeCursorPosition((e) => {
      this.cursorPosition = {
        line: e.position.lineNumber,
        column: e.position.column
      };
    });

    // Add breakpoint support - click on line number margin
    this.editor.onMouseDown((e) => {
      if (e.target.type === monaco.editor.MouseTargetType.GUTTER_LINE_NUMBERS) {
        const lineNumber = e.target.position?.lineNumber;
        if (lineNumber) {
          this.toggleBreakpoint(lineNumber);
        }
      }
    });
  }

  private addKeyboardShortcuts(): void {
    if (!this.editor) return;

    // Ctrl+Enter or Cmd+Enter to execute
    this.editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
      this.executeCode();
    });

    // Ctrl+Shift+F or Cmd+Shift+F for format
    this.editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyMod.Shift | monaco.KeyCode.KeyF, () => {
      this.formatCode();
    });
  }

  private setupCodeValidation(): void {
    if (!this.editor) return;

    // Set up TypeScript/JavaScript validation
    monaco.languages.typescript.javascriptDefaults.setDiagnosticsOptions({
      noSemanticValidation: false,
      noSyntaxValidation: false,
      noSuggestionDiagnostics: false
    });

    monaco.languages.typescript.javascriptDefaults.setCompilerOptions({
      target: monaco.languages.typescript.ScriptTarget.ES2020,
      allowNonTsExtensions: true,
      allowJs: true,
      checkJs: true
    });
  }

  private validateCode(code: string): void {
    try {
      // Basic syntax validation
      new Function(code);
    } catch (error: any) {
      const lines = code.split('\n');
      let lineNumber = 1;
      
      // Try to extract line number from error message
      const lineMatch = error.message.match(/line (\d+)/i);
      if (lineMatch) {
        lineNumber = parseInt(lineMatch[1]);
      }

      this.codeError.emit({
        line: lineNumber,
        message: error.message,
        severity: 'error'
      });
    }
  }

  private captureConsole(): void {
    this.consoleOutput = [];
    
    console.log = (...args: any[]) => {
      this.consoleOutput.push(`LOG: ${args.map(arg => 
        typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
      ).join(' ')}`);
      this.originalConsole.log.apply(console, args);
    };

    console.error = (...args: any[]) => {
      this.consoleOutput.push(`ERROR: ${args.map(arg => 
        typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
      ).join(' ')}`);
      this.originalConsole.error.apply(console, args);
    };

    console.warn = (...args: any[]) => {
      this.consoleOutput.push(`WARN: ${args.map(arg => 
        typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
      ).join(' ')}`);
      this.originalConsole.warn.apply(console, args);
    };

    console.info = (...args: any[]) => {
      this.consoleOutput.push(`INFO: ${args.map(arg => 
        typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
      ).join(' ')}`);
      this.originalConsole.info.apply(console, args);
    };
  }

  private restoreConsole(): void {
    console.log = this.originalConsole.log;
    console.error = this.originalConsole.error;
    console.warn = this.originalConsole.warn;
    console.info = this.originalConsole.info;
  }

  updateCode(newCode: string): void {
    if (this.editor && this.editor.getValue() !== newCode) {
      this.editor.setValue(newCode);
    }
  }

  executeCode(): void {
    if (!this.editor) return;

    const code = this.editor.getValue();
    const startTime = performance.now();
    
    this.captureConsole();
    
    try {
      // Create a more secure execution context
      const AsyncFunction = Object.getPrototypeOf(async function(){}).constructor;
      const func = new AsyncFunction(code);
      
      const result = func();
      
      // Handle both sync and async results
      if (result instanceof Promise) {
        result.then((asyncResult) => {
          const executionTime = performance.now() - startTime;
          this.restoreConsole();
          const executionResult = {
            result: asyncResult,
            output: [...this.consoleOutput],
            executionTime
          };
          this.lastExecution = executionResult;
          this.showExecutionResults = true;
          this.codeExecution.emit(executionResult);
        }).catch((error) => {
          const executionTime = performance.now() - startTime;
          this.restoreConsole();
          const executionResult = {
            error: error.message,
            output: [...this.consoleOutput],
            executionTime
          };
          this.lastExecution = executionResult;
          this.showExecutionResults = true;
          this.codeExecution.emit(executionResult);
        });
      } else {
        const executionTime = performance.now() - startTime;
        this.restoreConsole();
        const executionResult = {
          result,
          output: [...this.consoleOutput],
          executionTime
        };
        this.lastExecution = executionResult;
        this.showExecutionResults = true;
        this.codeExecution.emit(executionResult);
      }
    } catch (error: any) {
      const executionTime = performance.now() - startTime;
      this.restoreConsole();
      const executionResult = {
        error: error.message,
        output: [...this.consoleOutput],
        executionTime
      };
      this.lastExecution = executionResult;
      this.showExecutionResults = true;
      this.codeExecution.emit(executionResult);
    }
  }

  formatCode(): void {
    if (this.editor) {
      this.editor.getAction('editor.action.formatDocument')?.run();
    }
  }

  setTheme(theme: 'dark' | 'light'): void {
    if (this.editor) {
      const themeId = theme === 'dark' ? 'professional-dark' : 'professional-light';
      monaco.editor.setTheme(themeId);
    }
  }

  setReadOnly(readOnly: boolean): void {
    if (this.editor) {
      this.editor.updateOptions({ readOnly });
    }
  }

  insertCode(code: string): void {
    if (this.editor) {
      const selection = this.editor.getSelection();
      if (selection) {
        this.editor.executeEdits('insertCode', [{
          range: selection,
          text: code,
          forceMoveMarkers: true
        }]);
      }
    }
  }

  getSelectedText(): string {
    if (this.editor) {
      const selection = this.editor.getSelection();
      if (selection && !selection.isEmpty()) {
        return this.editor.getModel()?.getValueInRange(selection) || '';
      }
    }
    return '';
  }

  formatResult(result: any): string {
    if (result === null) return 'null';
    if (result === undefined) return 'undefined';
    if (typeof result === 'object') {
      try {
        return JSON.stringify(result, null, 2);
      } catch {
        return String(result);
      }
    }
    return String(result);
  }

  onThemeChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    const theme = target.value === 'dark' ? 'dark' : 'light';
    this.setTheme(theme);
  }

  // Debug Functions
  toggleDebugPanel(): void {
    this.showDebugPanel = !this.showDebugPanel;
  }

  toggleBreakpoint(lineNumber: number): void {
    if (this.debugBreakpoints.has(lineNumber)) {
      this.debugBreakpoints.delete(lineNumber);
    } else {
      this.debugBreakpoints.add(lineNumber);
    }
    this.updateBreakpointDecorations();
  }

  setBreakpoint(lineNumber: number): void {
    this.debugBreakpoints.add(lineNumber);
    this.updateBreakpointDecorations();
  }

  removeBreakpoint(lineNumber: number): void {
    this.debugBreakpoints.delete(lineNumber);
    this.updateBreakpointDecorations();
  }

  private updateBreakpointDecorations(): void {
    if (!this.editor) return;

    const decorations: monaco.editor.IModelDeltaDecoration[] = [];
    
    this.debugBreakpoints.forEach(lineNumber => {
      decorations.push({
        range: new monaco.Range(lineNumber, 1, lineNumber, 1),
        options: {
          isWholeLine: true,
          className: 'debug-breakpoint-line',
          glyphMarginClassName: 'debug-breakpoint-glyph',
          glyphMarginHoverMessage: { value: 'Breakpoint' }
        }
      });
    });

    this.debugDecorations = this.editor.deltaDecorations(this.debugDecorations, decorations);
  }

  executeWithDebugger(): void {
    if (!this.editor) return;

    const code = this.editor.getValue();
    
    // Add debugger statements at breakpoint lines
    const lines = code.split('\n');
    let instrumentedCode = '';
    
    lines.forEach((line, index) => {
      const lineNumber = index + 1;
      if (this.debugBreakpoints.has(lineNumber)) {
        instrumentedCode += `debugger; // Breakpoint at line ${lineNumber}\n`;
      }
      instrumentedCode += line + '\n';
    });

    // Execute the instrumented code
    this.captureConsole();
    
    try {
      const func = new Function(instrumentedCode);
      const result = func();
      
      this.lastExecution = {
        result,
        output: [...this.consoleOutput],
        executionTime: 0
      };
      this.showExecutionResults = true;
    } catch (error: any) {
      this.lastExecution = {
        error: error.message,
        output: [...this.consoleOutput],
        executionTime: 0
      };
      this.showExecutionResults = true;
    } finally {
      this.restoreConsole();
    }
  }

  getValue(): string {
    return this.editor?.getValue() || '';
  }
}