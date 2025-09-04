import { ComponentFixture, TestBed } from '@angular/core/testing';
import { render, screen } from '@testing-library/angular';
import { userEvent } from '@testing-library/user-event';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { App } from './app';
import { SocketService } from './socket.service';
import { BlocklyWorkspaceComponent } from './blockly-workspace/blockly-workspace.component';
import { MonacoEditorComponent } from './monaco-editor/monaco-editor.component';

// Mock de los servicios
const mockSocketService = {
  connect: jest.fn(),
  disconnect: jest.fn(),
  emit: jest.fn(),
  on: jest.fn(),
  connected: false
};

describe('App Component', () => {
  let component: App;
  let fixture: ComponentFixture<App>;
  let user: ReturnType<typeof userEvent.setup>;

  beforeEach(async () => {
    user = userEvent.setup();
    
    await TestBed.configureTestingModule({
      imports: [App, HttpClientTestingModule],
      providers: [
        { provide: SocketService, useValue: mockSocketService }
      ]
    })
    .overrideComponent(App, {
      remove: { imports: [BlocklyWorkspaceComponent, MonacoEditorComponent] },
      add: { 
        template: `
          <div>
            <header class="ide-header">
              <h1>{{title()}}</h1>
              <div class="header-actions">
                <button class="btn btn-primary" data-testid="toggle-sidebar">☰</button>
              </div>
            </header>
            <div class="current-pack">
              <span class="pack-name">{{ getCurrentPackName() }}</span>
            </div>
          </div>
        `
      }
    })
    .compileComponents();

    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('Inicialización', () => {
    it('should create', () => {
      expect(component).toBeTruthy();
    });

    it('should display the correct title', () => {
      expect(component.title()).toBe('Blockly Visual Programming IDE');
    });

    it('should initialize with default project pack', () => {
      expect(component.currentProjectPack).toBe('default');
      expect(component.getCurrentPackName()).toBe('Default Toolbox');
    });

    it('should generate unique user ID', () => {
      expect(component.currentUserId).toMatch(/^user_[a-z0-9]+$/);
    });
  });

  describe('Project Pack Management', () => {
    it('should list available project packs', () => {
      expect(component.availableProjectPacks).toHaveLength(2);
      expect(component.availableProjectPacks[0].id).toBe('default');
      expect(component.availableProjectPacks[1].id).toBe('bot-chat-project');
    });

    it('should switch project pack', async () => {
      const spy = jest.spyOn(component, 'switchProjectPack');
      await component.switchProjectPack('bot-chat-project');
      
      expect(spy).toHaveBeenCalledWith('bot-chat-project');
      expect(component.currentProjectPack).toBe('bot-chat-project');
    });

    it('should load bot chat demo', () => {
      const spy = jest.spyOn(component, 'switchProjectPack');
      component.loadBotChatDemo();
      
      expect(spy).toHaveBeenCalledWith('bot-chat-project');
    });
  });

  describe('UI State Management', () => {
    it('should toggle sidebar visibility', () => {
      expect(component.showSidebar).toBe(true);
      
      component.toggleSidebar();
      expect(component.showSidebar).toBe(false);
      
      component.toggleSidebar();
      expect(component.showSidebar).toBe(true);
    });

    it('should switch themes', () => {
      component.switchTheme('dark');
      expect(component.activeTheme).toBe('dark');
      
      component.switchTheme('light');
      expect(component.activeTheme).toBe('light');
    });

    it('should update editor config', () => {
      const newConfig = { fontSize: 16 };
      component.updateEditorConfig(newConfig);
      
      expect(component.editorConfig.fontSize).toBe(16);
    });
  });

  describe('Project Management', () => {
    beforeEach(() => {
      // Setup localStorage mock
      const localStorageMock = {
        getItem: jest.fn(),
        setItem: jest.fn(),
        removeItem: jest.fn(),
        clear: jest.fn()
      };
      Object.defineProperty(window, 'localStorage', {
        value: localStorageMock
      });
    });

    it('should save project to localStorage', () => {
      const projectData = {
        metadata: {
          id: 'test-project',
          name: 'Test Project',
          description: 'Test description',
          version: '1.0.0',
          createdAt: new Date(),
          lastModified: new Date(),
          author: 'Test Author',
          tags: ['test']
        },
        workspaceXml: '<xml></xml>',
        generatedCode: 'console.log("test");'
      };

      component.currentProject = projectData.metadata;
      component.saveProjectToStorage(projectData);

      expect(localStorage.setItem).toHaveBeenCalledWith(
        'blockly-project-test-project',
        JSON.stringify(projectData)
      );
    });

    it('should load saved projects from localStorage', () => {
      const mockProjects = {
        'blockly-project-test1': JSON.stringify({
          metadata: { id: 'test1', name: 'Test 1', tags: [] },
          workspaceXml: '<xml></xml>',
          generatedCode: ''
        })
      };

      jest.spyOn(Storage.prototype, 'key').mockImplementation((index) => 
        index === 0 ? 'blockly-project-test1' : null
      );
      jest.spyOn(Storage.prototype, 'getItem').mockImplementation((key) => 
        mockProjects[key] || null
      );
      Object.defineProperty(Storage.prototype, 'length', { value: 1 });

      component.loadSavedProjects();

      expect(component.savedProjects).toHaveLength(1);
      expect(component.savedProjects[0].metadata.id).toBe('test1');
    });

    it('should delete project from storage', () => {
      const project = {
        metadata: { id: 'test-project' },
        workspaceXml: '',
        generatedCode: ''
      };

      component.deleteProject(project);

      expect(localStorage.removeItem).toHaveBeenCalledWith('blockly-project-test-project');
    });
  });

  describe('Socket Connection', () => {
    it('should connect to socket server', () => {
      component.connectToSocket();
      
      expect(mockSocketService.connect).toHaveBeenCalled();
    });

    it('should disconnect from socket server', () => {
      component.disconnectFromSocket();
      
      expect(mockSocketService.disconnect).toHaveBeenCalled();
    });

    it('should handle connection status changes', () => {
      component.ngOnInit();
      
      // Simular cambio de estado de conexión
      const onConnectionChange = mockSocketService.on.mock.calls.find(
        call => call[0] === 'connect'
      )?.[1];
      
      if (onConnectionChange) {
        onConnectionChange();
        expect(component.isConnected).toBe(true);
      }
    });
  });

  describe('Error Handling', () => {
    it('should handle workspace errors gracefully', () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      
      // Simular error en workspace
      component.clearWorkspace();
      
      // Should not throw
      expect(() => component.clearWorkspace()).not.toThrow();
      
      consoleSpy.mockRestore();
    });

    it('should validate project data before saving', () => {
      const invalidProject = {
        metadata: null,
        workspaceXml: '<xml></xml>',
        generatedCode: ''
      };

      expect(() => component.saveProjectToStorage(invalidProject as any)).not.toThrow();
    });
  });
});
