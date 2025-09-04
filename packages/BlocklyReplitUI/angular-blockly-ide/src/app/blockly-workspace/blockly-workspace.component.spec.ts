import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { BlocklyWorkspaceComponent } from './blockly-workspace.component';

describe('BlocklyWorkspaceComponent', () => {
  let component: BlocklyWorkspaceComponent;
  let fixture: ComponentFixture<BlocklyWorkspaceComponent>;
  let httpMock: HttpTestingController;

  // Mock Blockly
  const mockWorkspace = {
    dispose: jest.fn(),
    clear: jest.fn(),
    getAllBlocks: jest.fn(() => []),
    addChangeListener: jest.fn(),
    removeChangeListener: jest.fn()
  };

  beforeEach(async () => {
    // Setup Blockly mock
    (global as any).Blockly = {
      inject: jest.fn(() => mockWorkspace),
      getMainWorkspace: jest.fn(() => mockWorkspace),
      Xml: {
        workspaceToDom: jest.fn(() => document.createElement('xml')),
        domToText: jest.fn(() => '<xml></xml>'),
        textToDom: jest.fn(() => document.createElement('xml')),
        domToWorkspace: jest.fn()
      }
    };

    await TestBed.configureTestingModule({
      imports: [BlocklyWorkspaceComponent, HttpClientTestingModule]
    }).compileComponents();

    fixture = TestBed.createComponent(BlocklyWorkspaceComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  describe('Initialization', () => {
    it('should create', () => {
      expect(component).toBeTruthy();
    });

    it('should initialize Blockly workspace', () => {
      expect((global as any).Blockly.inject).toHaveBeenCalled();
      expect(component.workspace).toBeDefined();
    });

    it('should setup default toolbox', () => {
      expect(component.toolbox).toBeDefined();
      expect(component.toolbox.contents).toBeDefined();
    });
  });

  describe('Project Pack Management', () => {
    it('should load toolbox configuration', async () => {
      const mockToolbox = {
        kind: 'categoryToolbox',
        contents: [{ kind: 'category', name: 'Test', contents: [] }]
      };

      const promise = component.loadToolboxConfig('test-toolbox.json');
      
      const req = httpMock.expectOne('/assets/test-toolbox.json');
      expect(req.request.method).toBe('GET');
      req.flush(mockToolbox);

      await promise;
      expect(component.toolbox).toEqual(mockToolbox);
    });

    it('should handle toolbox loading errors', async () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

      const promise = component.loadToolboxConfig('nonexistent.json');
      
      const req = httpMock.expectOne('/assets/nonexistent.json');
      req.error(new ErrorEvent('Network error'));

      await promise;
      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining('Failed to load toolbox')
      );

      consoleSpy.mockRestore();
    });

    it('should load project pack completely', async () => {
      const mockConfig = {
        name: 'Test Pack',
        toolbox: 'test-toolbox.json',
        blocks: 'test-blocks.ts',
        runtime: 'test-runtime.js',
        workspace: 'test-workspace.xml'
      };

      const mockToolbox = { kind: 'categoryToolbox', contents: [] };
      const mockWorkspaceXml = '<xml><block type="test"></block></xml>';

      // Start loading project pack
      const promise = component.loadProjectPack(mockConfig);
      
      // Mock toolbox request
      const toolboxReq = httpMock.expectOne('/assets/test-toolbox.json');
      toolboxReq.flush(mockToolbox);
      
      // Mock workspace request
      const workspaceReq = httpMock.expectOne('/assets/test-workspace.xml');
      workspaceReq.flush(mockWorkspaceXml);

      await promise;
      
      expect(component.currentProject).toEqual(mockConfig);
      expect(component.toolbox).toEqual(mockToolbox);
    });
  });

  describe('Workspace Operations', () => {
    beforeEach(() => {
      component.workspace = mockWorkspace as any;
    });

    it('should clear workspace', () => {
      component.clearWorkspace();
      expect(mockWorkspace.clear).toHaveBeenCalled();
    });

    it('should export workspace XML', () => {
      const mockXml = '<xml><block type="test"></block></xml>';
      (global as any).Blockly.Xml.domToText.mockReturnValue(mockXml);

      const result = component.exportWorkspace();
      expect(result).toBe(mockXml);
      expect((global as any).Blockly.Xml.workspaceToDom).toHaveBeenCalledWith(mockWorkspace);
    });

    it('should load project XML', () => {
      const xmlContent = '<xml><block type="test"></block></xml>';
      
      component.loadProject(xmlContent);
      
      expect((global as any).Blockly.Xml.textToDom).toHaveBeenCalledWith(xmlContent);
      expect((global as any).Blockly.Xml.domToWorkspace).toHaveBeenCalled();
    });

    it('should handle invalid XML gracefully', () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      const invalidXml = '<xml><invalid></xml>';

      // Make textToDom throw an error
      (global as any).Blockly.Xml.textToDom.mockImplementation(() => {
        throw new Error('Invalid XML');
      });

      component.loadProject(invalidXml);
      
      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining('Failed to load project')
      );

      consoleSpy.mockRestore();
    });

    it('should generate JavaScript code', () => {
      const mockCode = 'console.log("Generated code");';
      (global as any).Blockly = {
        ...(global as any).Blockly,
        JavaScript: {
          workspaceToCode: jest.fn(() => mockCode)
        }
      };

      const result = component.generateCode();
      expect(result).toBe(mockCode);
    });
  });

  describe('Event Handling', () => {
    beforeEach(() => {
      component.workspace = mockWorkspace as any;
    });

    it('should emit code changes', () => {
      const spy = jest.spyOn(component.codeGenerated, 'emit');
      const mockCode = 'console.log("test");';
      
      jest.spyOn(component, 'generateCode').mockReturnValue(mockCode);
      
      component.onWorkspaceChange();
      
      expect(spy).toHaveBeenCalledWith(mockCode);
    });

    it('should handle workspace change events', () => {
      const spy = jest.spyOn(component, 'onWorkspaceChange');
      
      // Simulate workspace change
      const changeHandler = mockWorkspace.addChangeListener.mock.calls[0]?.[0];
      if (changeHandler) {
        changeHandler();
        expect(spy).toHaveBeenCalled();
      }
    });
  });

  describe('Component Lifecycle', () => {
    it('should cleanup on destroy', () => {
      component.ngOnDestroy();
      
      if (component.workspace) {
        expect(mockWorkspace.dispose).toHaveBeenCalled();
      }
    });

    it('should handle missing workspace on destroy', () => {
      component.workspace = null;
      
      expect(() => component.ngOnDestroy()).not.toThrow();
    });
  });

  describe('Runtime Support', () => {
    it('should load runtime scripts', async () => {
      const runtimeFile = 'test-runtime.js';
      
      // Create a script element mock
      const mockScript = {
        src: '',
        onload: null as (() => void) | null,
        onerror: null as (() => void) | null
      };
      
      jest.spyOn(document, 'createElement').mockReturnValue(mockScript as any);
      jest.spyOn(document.head, 'appendChild').mockImplementation();

      const promise = component.loadRuntimeSupport(runtimeFile);
      
      // Simulate successful script load
      if (mockScript.onload) {
        mockScript.onload();
      }
      
      await promise;
      
      expect(mockScript.src).toBe('/assets/test-runtime.js');
      expect(document.head.appendChild).toHaveBeenCalledWith(mockScript);
    });

    it('should handle runtime loading errors', async () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      const runtimeFile = 'nonexistent-runtime.js';
      
      const mockScript = {
        src: '',
        onload: null as (() => void) | null,
        onerror: null as (() => void) | null
      };
      
      jest.spyOn(document, 'createElement').mockReturnValue(mockScript as any);
      jest.spyOn(document.head, 'appendChild').mockImplementation();

      const promise = component.loadRuntimeSupport(runtimeFile);
      
      // Simulate script loading error
      if (mockScript.onerror) {
        mockScript.onerror();
      }
      
      await promise;
      
      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining('Failed to load runtime support')
      );

      consoleSpy.mockRestore();
    });
  });
});