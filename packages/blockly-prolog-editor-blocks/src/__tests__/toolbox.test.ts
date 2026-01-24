/**
 * Tests for Toolbox Configuration
 */

import {
  prologSessionsCategory,
  prologQueriesCategory,
  prologKnowledgeBaseCategory,
  prologTemplatesCategory,
  prologTelemetryCategory,
  prologToolboxCategories,
  prologToolboxConfig,
  allPrologBlockTypes
} from '../toolbox/prolog-toolbox';

describe('Prolog Toolbox Configuration', () => {
  describe('Category Definitions', () => {
    it('should define 5 categories', () => {
      expect(prologToolboxCategories).toHaveLength(5);
    });

    it('prologSessionsCategory should have 6 blocks', () => {
      expect(prologSessionsCategory.kind).toBe('category');
      expect(prologSessionsCategory.name).toBe('🧠 Sessions');
      expect((prologSessionsCategory as any).contents).toHaveLength(6);
    });

    it('prologQueriesCategory should have 8 blocks', () => {
      expect(prologQueriesCategory.name).toBe('🔍 Queries');
      expect((prologQueriesCategory as any).contents).toHaveLength(8);
    });

    it('prologKnowledgeBaseCategory should have 8 blocks', () => {
      expect(prologKnowledgeBaseCategory.name).toBe('📚 Knowledge Base');
      expect((prologKnowledgeBaseCategory as any).contents).toHaveLength(8);
    });

    it('prologTemplatesCategory should have 8 blocks', () => {
      expect(prologTemplatesCategory.name).toBe('📋 Templates');
      expect((prologTemplatesCategory as any).contents).toHaveLength(8);
    });

    it('prologTelemetryCategory should have 8 blocks', () => {
      expect(prologTelemetryCategory.name).toBe('📡 Telemetry');
      expect((prologTelemetryCategory as any).contents).toHaveLength(8);
    });
  });

  describe('Block Types List', () => {
    it('should list 38 block types', () => {
      expect(allPrologBlockTypes).toHaveLength(38);
    });

    it('should have correct prefixes', () => {
      allPrologBlockTypes.forEach(type => {
        expect(type.startsWith('prolog_')).toBe(true);
      });
    });

    it('should include session blocks', () => {
      expect(allPrologBlockTypes).toContain('prolog_create_session');
      expect(allPrologBlockTypes).toContain('prolog_destroy_session');
    });

    it('should include query blocks', () => {
      expect(allPrologBlockTypes).toContain('prolog_query');
      expect(allPrologBlockTypes).toContain('prolog_assert_fact');
    });

    it('should include knowledge base blocks', () => {
      expect(allPrologBlockTypes).toContain('prolog_consult_file');
      expect(allPrologBlockTypes).toContain('prolog_load_rules_from_db');
    });

    it('should include template blocks', () => {
      expect(allPrologBlockTypes).toContain('prolog_get_templates');
      expect(allPrologBlockTypes).toContain('prolog_list_sdk_templates');
    });

    it('should include telemetry blocks', () => {
      expect(allPrologBlockTypes).toContain('prolog_get_telemetry_status');
      expect(allPrologBlockTypes).toContain('prolog_sbr_reasoning');
    });
  });

  describe('Toolbox Config', () => {
    it('should be a categoryToolbox', () => {
      expect(prologToolboxConfig.kind).toBe('categoryToolbox');
    });

    it('should have Prolog Editor parent category', () => {
      const contents = prologToolboxConfig.contents as any[];
      expect(contents).toHaveLength(1);
      expect(contents[0].name).toBe('🧬 Prolog Editor');
    });
  });

  describe('Category Colors', () => {
    it('categories should have distinct colours', () => {
      const colours = prologToolboxCategories.map((c: any) => c.colour);
      expect(colours).toEqual(['160', '230', '65', '45', '330']);
    });
  });
});
