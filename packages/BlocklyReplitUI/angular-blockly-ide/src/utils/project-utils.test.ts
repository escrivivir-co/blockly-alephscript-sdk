// ====================================
// TESTS UNITARIOS - UTILIDADES
// ====================================

describe('Project Utils', () => {
  describe('generateProjectId', () => {
    it('should generate unique project IDs', () => {
      const generateProjectId = (): string => {
        return `project_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      };

      const id1 = generateProjectId();
      const id2 = generateProjectId();
      
      expect(id1).toMatch(/^project_\d+_[a-z0-9]{9}$/);
      expect(id2).toMatch(/^project_\d+_[a-z0-9]{9}$/);
      expect(id1).not.toBe(id2);
    });
  });

  describe('validateProjectData', () => {
    it('should validate complete project data', () => {
      const validateProjectData = (data: any): boolean => {
        return !!(
          data &&
          data.metadata &&
          data.metadata.id &&
          data.metadata.name &&
          data.workspaceXml &&
          typeof data.workspaceXml === 'string'
        );
      };

      const validData = {
        metadata: {
          id: 'test-123',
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

      expect(validateProjectData(validData)).toBe(true);
      expect(validateProjectData(null)).toBe(false);
      expect(validateProjectData({})).toBe(false);
      expect(validateProjectData({ metadata: {} })).toBe(false);
    });
  });

  describe('formatProjectName', () => {
    it('should format project names correctly', () => {
      const formatProjectName = (name: string): string => {
        return name.trim().replace(/[^a-zA-Z0-9\s-]/g, '').substring(0, 50);
      };

      expect(formatProjectName('  My Project  ')).toBe('My Project');
      expect(formatProjectName('Project@#$%Name')).toBe('ProjectName');
      expect(formatProjectName('A'.repeat(60))).toBe('A'.repeat(50));
    });
  });
});