/**
 * AlephScript Service for BlocklyEditor UI
 * Connects to the AlephScript mesh using MASTER-ROOM protocol
 * 
 * @épica MCP-CHANNELS-1.0.0 - Socket.IO mesh integration
 */
import { Injectable, OnDestroy } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';
import { io, Socket } from 'socket.io-client';
import { AlephScriptConfig, ConnectionStatus } from '../models/interfaces';

// Helper function for unique session IDs
function getHash(key: string): string {
  const h = (s: string) => s.substring(s.length - 2);
  const a = new Date().getTime().toString();
  const b = Math.random().toString();
  return key + ">" + h(a) + h(b);
}

@Injectable({
  providedIn: 'root'
})
export class AlephScriptService implements OnDestroy {
  private socket: Socket | null = null;
  
  // Connection state
  private connectionStatusSubject = new BehaviorSubject<ConnectionStatus>('disconnected');
  public connectionStatus$ = this.connectionStatusSubject.asObservable();
  
  // Room events
  private roomEvents$ = new Subject<{ event: string; data: any; room: string }>();
  public onRoomEvent$ = this.roomEvents$.asObservable();
  
  // Capabilities received from mesh
  private capabilities$ = new BehaviorSubject<string[]>([]);
  public onCapabilities$ = this.capabilities$.asObservable();
  
  // Current subscribed rooms
  private subscribedRooms = new Set<string>();
  
  private config: AlephScriptConfig = {
    serverUrl: 'http://localhost:3010',
    autoReconnect: true,
    reconnectAttempts: 5,
    reconnectDelay: 1000
  };

  // Bot identity
  private readonly BOT_NAME = 'blockly-gamify-ui';
  private readonly ROOM_NAME = 'blockly-gamify-ui_ROOM';
  private sessionId = '';

  constructor() {}

  ngOnDestroy(): void {
    this.disconnect();
  }

  connect(config?: Partial<AlephScriptConfig>): void {
    if (config) {
      this.config = { ...this.config, ...config };
    }

    this.sessionId = getHash('BlocklyUI');
    this.connectionStatusSubject.next('connecting');
    
    this.socket = io(this.config.serverUrl, {
      autoConnect: true,
      reconnection: this.config.autoReconnect,
      reconnectionAttempts: this.config.reconnectAttempts,
      reconnectionDelay: this.config.reconnectDelay,
      timeout: 5000,
      transports: ['websocket', 'polling']
    });

    this.setupEventHandlers();
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.connectionStatusSubject.next('disconnected');
      this.subscribedRooms.clear();
    }
  }

  private setupEventHandlers(): void {
    if (!this.socket) return;

    this.socket.on('connect', () => {
      console.log('✅ BlocklyUI connected to AlephScript mesh');
      this.connectionStatusSubject.next('connected');
      this.registerAsMeshClient();
    });

    this.socket.on('disconnect', (reason) => {
      console.log('❌ BlocklyUI disconnected:', reason);
      this.connectionStatusSubject.next('disconnected');
    });

    this.socket.on('connect_error', (error) => {
      console.error('🔴 BlocklyUI connection error:', error);
      this.connectionStatusSubject.next('error');
    });

    // MASTER-ROOM Protocol handlers
    this.socket.on('CLIENT_REGISTERED', (data) => {
      console.log('📝 Registered in mesh:', data);
    });

    this.socket.on('ROOM_JOINED', (data) => {
      console.log('🚪 Joined room:', data);
      this.subscribedRooms.add(data.room);
    });

    this.socket.on('MASTER_ANNOUNCED', (data) => {
      console.log('👑 Master announced:', data);
      if (data.features) {
        this.capabilities$.next(data.features);
      }
    });

    this.socket.on('ROOM_MESSAGE', (data) => {
      this.roomEvents$.next(data);
    });

    this.socket.on('SET_PROLOG_QUERY', (data) => {
      this.roomEvents$.next({ event: 'SET_PROLOG_QUERY', data, room: 'prolog-mcp-server_ROOM' });
    });

    this.socket.on('SET_PROLOG_SESSIONS', (data) => {
      this.roomEvents$.next({ event: 'SET_PROLOG_SESSIONS', data, room: 'prolog-mcp-server_ROOM' });
    });
  }

  private registerAsMeshClient(): void {
    if (!this.socket) return;

    this.socket.emit('CLIENT_REGISTER', {
      usuario: this.BOT_NAME,
      sesion: this.sessionId
    });

    this.socket.emit('CLIENT_SUSCRIBE', { room: this.ROOM_NAME });
    this.socket.emit('CLIENT_SUSCRIBE', { room: 'prolog-mcp-server_ROOM' });
    this.socket.emit('CLIENT_SUSCRIBE', { room: 'devops-mcp-server_ROOM' });

    console.log('📡 BlocklyUI registered with rooms:', 
      [this.ROOM_NAME, 'prolog-mcp-server_ROOM', 'devops-mcp-server_ROOM']);
  }

  subscribeToRoom(room: string): void {
    if (!this.socket || this.subscribedRooms.has(room)) return;
    this.socket.emit('CLIENT_SUSCRIBE', { room });
    this.subscribedRooms.add(room);
  }

  emitToRoom(event: string, data: any, room: string): void {
    if (!this.socket?.connected) return;
    this.socket.emit('ROOM_MESSAGE', { event, data, room });
  }

  queryProlog(sessionId: string, query: string): void {
    this.socket?.emit('GET_PROLOG_QUERY', { sessionId, query });
  }

  getPrologSessions(): void {
    this.socket?.emit('GET_PROLOG_SESSIONS');
  }

  emit(event: string, data?: any): void {
    if (this.socket?.connected) {
      this.socket.emit(event, data);
    }
  }

  on(event: string, handler: (data: any) => void): void {
    this.socket?.on(event, handler);
  }

  off(event: string, handler?: (data: any) => void): void {
    this.socket?.off(event, handler);
  }

  notifyCodeGenerated(code: string, language: string): void {
    this.emitToRoom('code-generated', {
      code, language,
      timestamp: new Date().toISOString()
    }, this.ROOM_NAME);
  }

  getConnectionStatus(): ConnectionStatus {
    return this.connectionStatusSubject.value;
  }

  isConnected(): boolean {
    return this.socket?.connected === true;
  }

  getSubscribedRooms(): string[] {
    return Array.from(this.subscribedRooms);
  }
}
