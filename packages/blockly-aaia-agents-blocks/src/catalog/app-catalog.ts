/**
 * AAIA App Catalog
 * Catalog of available AAIA applications that can be loaded
 */

export interface AAIAApp {
    id: string;
    name: string;
    description: string;
    fias: string[];
    defaultConfig?: Record<string, any>;
}

/**
 * Catalog of available AAIA applications
 * Based on AAIAGallery/fia-catalog.json
 */
export const APP_CATALOG: Record<string, AAIAApp> = {
    'demo-logica': {
        id: 'demo-logica',
        name: 'Demo Lógica',
        description: 'Demostración de razonamiento lógico con FIAs reactivas',
        fias: ['FIA-Logica', 'FIA-Percepcion'],
        defaultConfig: {}
    },
    'demo-sbr': {
        id: 'demo-sbr',
        name: 'Demo SBR (Sistema Basado en Reglas)',
        description: 'Sistema basado en reglas para IoT',
        fias: ['FIA-SBR'],
        defaultConfig: {}
    },
    'demo-turing': {
        id: 'demo-turing',
        name: 'Demo Máquina de Turing',
        description: 'Simulador de máquina de Turing universal',
        fias: ['FIA-Turing'],
        defaultConfig: {}
    },
    'demo-agentes': {
        id: 'demo-agentes',
        name: 'Demo Agentes Múltiples',
        description: 'Demostración multi-agente con coordinación',
        fias: ['FIA-Coordinador', 'FIA-Trabajador-1', 'FIA-Trabajador-2'],
        defaultConfig: {}
    },
    'teatro-itaca': {
        id: 'teatro-itaca',
        name: 'Teatro: Ítaca Digital',
        description: 'Obra de teatro interactivo con personajes autónomos',
        fias: ['FIA-Lucas', 'FIA-Penelope', 'FIA-Telémaco'],
        defaultConfig: {
            obra: 'itaca_digital',
            modo: 'interactivo'
        }
    },
    'teatro-cronos': {
        id: 'teatro-cronos',
        name: 'Teatro: Cronos',
        description: 'Exploración temporal con agentes conscientes del tiempo',
        fias: ['FIA-Cronos', 'FIA-Kairos'],
        defaultConfig: {
            obra: 'cronos',
            modo: 'lineal'
        }
    }
};

/**
 * Get dropdown options for Blockly field
 */
export function getAppDropdownOptions(): [string, string][] {
    return Object.entries(APP_CATALOG).map(([id, app]) => [app.name, id]);
}

/**
 * Get app by ID
 */
export function getApp(appId: string): AAIAApp | undefined {
    return APP_CATALOG[appId];
}

/**
 * List all available apps
 */
export function listApps(): AAIAApp[] {
    return Object.values(APP_CATALOG);
}

export default APP_CATALOG;
