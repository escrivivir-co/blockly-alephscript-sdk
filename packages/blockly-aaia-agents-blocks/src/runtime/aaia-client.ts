/**
 * AAIA Runtime Client
 * 
 * HTTP + Socket.IO client for interacting with AAIA Server.
 * Used by generated Blockly code to execute AAIA operations.
 */

import axios, { AxiosInstance } from 'axios';
import { io, Socket } from 'socket.io-client';

export interface AAIASession {
    sessionId: string;
    appId: string;
    createdAt: string;
    fias: AAIAFia[];
}

export interface AAIAFia {
    index: number;
    nombre: string;
    estado: 'PLAY' | 'PAUSE' | 'STOP' | 'PLAY_STEP';
    ciclos: number;
    ultimoResultado?: any;
}

export interface AAIAMundo {
    entidades: AAIAEntity[];
    contexto: Record<string, any>;
    timestamp: string;
}

export interface AAIAEntity {
    id: string;
    tipo: string;
    propiedades: Record<string, any>;
}

export interface AAIAPercepto {
    tipo: 'sensor' | 'evento' | 'comando';
    payload: Record<string, any>;
    fuente: string;
    timestamp: string;
}

export interface AAIAStepResult {
    fiaIndex: number;
    ciclo: number;
    eferencias: any[];
    duration: number;
}

export interface AAIAClientConfig {
    baseUrl: string;
    socketPath?: string;
    timeout?: number;
    autoConnect?: boolean;
}

type EventHandler = (data: any) => void;

/**
 * AAIA Runtime Client
 * Provides methods for all AAIA operations used by Blockly-generated code.
 */
export class AAIAClient {
    private http: AxiosInstance;
    private socket: Socket | null = null;
    private config: AAIAClientConfig;
    private eventHandlers: Map<string, Map<string, EventHandler[]>> = new Map();
    private connected: boolean = false;

    constructor(config: Partial<AAIAClientConfig> = {}) {
        this.config = {
            baseUrl: config.baseUrl || 'http://localhost:3007',
            socketPath: config.socketPath || '/socket.io',
            timeout: config.timeout || 30000,
            autoConnect: config.autoConnect ?? false  // Default to false to avoid connection errors when server is not running
        };

        this.http = axios.create({
            baseURL: this.config.baseUrl,
            timeout: this.config.timeout,
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (this.config.autoConnect) {
            this.connect();
        }
    }

    // ==================== Connection ====================

    /**
     * Connect to Socket.IO server
     */
    connect(): Promise<void> {
        return new Promise((resolve, reject) => {
            if (this.socket?.connected) {
                resolve();
                return;
            }

            this.socket = io(this.config.baseUrl, {
                path: this.config.socketPath,
                transports: ['websocket', 'polling']
            });

            this.socket.on('connect', () => {
                this.connected = true;
                console.log('[AAIA Client] Connected to server');
                resolve();
            });

            this.socket.on('disconnect', () => {
                this.connected = false;
                console.log('[AAIA Client] Disconnected from server');
            });

            this.socket.on('connect_error', (error) => {
                console.error('[AAIA Client] Connection error:', error);
                reject(error);
            });

            // Set up global event routing
            this.setupEventRouting();
        });
    }

    /**
     * Disconnect from Socket.IO server
     */
    disconnect(): void {
        if (this.socket) {
            this.socket.disconnect();
            this.socket = null;
            this.connected = false;
        }
    }

    private setupEventRouting(): void {
        if (!this.socket) return;

        const events = [
            'FIA_STEP',
            'FIA_STATE_CHANGED',
            'PERCEPTO_RECEIVED',
            'EFERENCIA_GENERATED',
            'MUNDO_UPDATED',
            'SESSION_CREATED',
            'SESSION_DESTROYED'
        ];

        for (const event of events) {
            this.socket.on(event, (data: any) => {
                const sessionId = data?.sessionId;
                if (sessionId) {
                    const handlers = this.eventHandlers.get(event)?.get(sessionId);
                    handlers?.forEach(handler => handler(data));
                }
            });
        }
    }

    // ==================== Sessions ====================

    /**
     * Create a new AAIA session
     */
    async createSession(appId: string, name?: string): Promise<AAIASession> {
        const response = await this.http.post('/api/sessions', { appId, name });
        const session = response.data;
        
        // Join the session room for events
        if (this.socket) {
            this.socket.emit('JOIN_SESSION', { sessionId: session.sessionId });
        }
        
        return session;
    }

    /**
     * Destroy an AAIA session
     */
    async destroySession(sessionId: string): Promise<void> {
        // Leave the session room
        if (this.socket) {
            this.socket.emit('LEAVE_SESSION', { sessionId });
        }
        
        await this.http.delete(`/api/sessions/${sessionId}`);
        
        // Clean up event handlers
        for (const [, sessionMap] of this.eventHandlers) {
            sessionMap.delete(sessionId);
        }
    }

    /**
     * List all active sessions
     */
    async listSessions(): Promise<AAIASession[]> {
        const response = await this.http.get('/api/sessions');
        return response.data;
    }

    /**
     * Get a specific session
     */
    async getSession(sessionId: string): Promise<AAIASession> {
        const response = await this.http.get(`/api/sessions/${sessionId}`);
        return response.data;
    }

    // ==================== FIAs ====================

    /**
     * List all FIAs in a session
     */
    async listFias(sessionId: string): Promise<AAIAFia[]> {
        const response = await this.http.get(`/api/sessions/${sessionId}/fias`);
        return response.data;
    }

    /**
     * Set the state of a FIA
     */
    async setFiaState(sessionId: string, fiaIndex: number, state: 'PLAY' | 'PAUSE' | 'STOP' | 'PLAY_STEP'): Promise<void> {
        await this.http.post(`/api/sessions/${sessionId}/fias/${fiaIndex}/state`, { state });
    }

    /**
     * Step a FIA (execute one cognitive cycle)
     */
    async stepFia(sessionId: string, fiaIndex: number): Promise<AAIAStepResult> {
        const response = await this.http.post(`/api/sessions/${sessionId}/fias/${fiaIndex}/step`);
        return response.data;
    }

    /**
     * Play all FIAs in a session
     */
    async playAllFias(sessionId: string): Promise<void> {
        const fias = await this.listFias(sessionId);
        await Promise.all(fias.map((_, i) => this.setFiaState(sessionId, i, 'PLAY')));
    }

    /**
     * Pause all FIAs in a session
     */
    async pauseAllFias(sessionId: string): Promise<void> {
        const fias = await this.listFias(sessionId);
        await Promise.all(fias.map((_, i) => this.setFiaState(sessionId, i, 'PAUSE')));
    }

    /**
     * Stop all FIAs in a session
     */
    async stopAllFias(sessionId: string): Promise<void> {
        const fias = await this.listFias(sessionId);
        await Promise.all(fias.map((_, i) => this.setFiaState(sessionId, i, 'STOP')));
    }

    // ==================== Mundo ====================

    /**
     * Query the current state of the mundo
     */
    async queryMundo(sessionId: string): Promise<AAIAMundo> {
        const response = await this.http.get(`/api/sessions/${sessionId}/mundo`);
        return response.data;
    }

    /**
     * Send a percepto to the mundo
     */
    async sendPercepto(
        sessionId: string,
        tipo: 'sensor' | 'evento' | 'comando',
        payload: Record<string, any>,
        fuente: string = 'blockly'
    ): Promise<void> {
        await this.http.post(`/api/sessions/${sessionId}/perceptos`, {
            tipo,
            payload,
            fuente
        });
    }

    // ==================== Events ====================

    /**
     * Subscribe to an event for a session
     */
    on(event: string, sessionId: string, handler: EventHandler): void {
        if (!this.eventHandlers.has(event)) {
            this.eventHandlers.set(event, new Map());
        }
        const sessionMap = this.eventHandlers.get(event)!;
        if (!sessionMap.has(sessionId)) {
            sessionMap.set(sessionId, []);
        }
        sessionMap.get(sessionId)!.push(handler);
    }

    /**
     * Unsubscribe from an event for a session
     */
    off(event: string, sessionId: string): void {
        this.eventHandlers.get(event)?.delete(sessionId);
    }

    /**
     * Unsubscribe from all events for a session
     */
    offAll(sessionId: string): void {
        for (const [, sessionMap] of this.eventHandlers) {
            sessionMap.delete(sessionId);
        }
    }

    /**
     * Emit a custom event
     */
    emit(event: string, sessionId: string, data: any): void {
        if (this.socket) {
            this.socket.emit(event, { sessionId, ...data });
        }
    }

    // ==================== Utilities ====================

    /**
     * Wait for a condition to be true
     */
    async waitForCondition(
        sessionId: string,
        condition: () => boolean,
        timeoutMs: number = 5000
    ): Promise<void> {
        const startTime = Date.now();
        while (!condition()) {
            if (Date.now() - startTime > timeoutMs) {
                throw new Error(`Condition timeout after ${timeoutMs}ms`);
            }
            await new Promise(r => setTimeout(r, 100));
        }
    }

    /**
     * Collect results from a session for a duration
     */
    async collectResults(sessionId: string, durationMs: number): Promise<AAIAStepResult[]> {
        const results: AAIAStepResult[] = [];
        
        const handler = (data: AAIAStepResult) => {
            results.push(data);
        };
        
        this.on('FIA_STEP', sessionId, handler);
        
        await new Promise(r => setTimeout(r, durationMs));
        
        this.off('FIA_STEP', sessionId);
        
        return results;
    }

    /**
     * Check if connected to server
     */
    isConnected(): boolean {
        return this.connected;
    }
}

// Default client instance
export const aaiaClient = new AAIAClient();

// Factory function for custom configurations
export function createAAIAClient(config: Partial<AAIAClientConfig> = {}): AAIAClient {
    return new AAIAClient(config);
}
