import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Observable, BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SocketService {
  private socket: Socket;
  private connectedSubject = new BehaviorSubject<boolean>(false);
  public connected$ = this.connectedSubject.asObservable();

  constructor() {
    // Initialize socket connection
    this.socket = io('http://localhost:3001', {
      autoConnect: false
    });
    
    this.socket.on('connect', () => {
      console.log('Connected to server');
      this.connectedSubject.next(true);
    });

    this.socket.on('disconnect', () => {
      console.log('Disconnected from server');
      this.connectedSubject.next(false);
    });

    this.socket.on('connect_error', (error) => {
      console.error('Connection error:', error);
      this.connectedSubject.next(false);
    });
  }

  connect(): void {
    if (!this.socket.connected) {
      this.socket.connect();
    }
  }

  disconnect(): void {
    if (this.socket.connected) {
      this.socket.disconnect();
    }
  }

  // Emit workspace changes
  emitWorkspaceChange(workspaceXml: string, userId: string): void {
    this.socket.emit('workspace-change', { workspaceXml, userId });
  }

  // Broadcast workspace changes to all users in room
  broadcastWorkspaceChange(userId: string, workspaceXml: string): void {
    this.socket.emit('workspace-change', { userId, workspaceXml });
  }

  // Listen for workspace changes from other users
  onWorkspaceChange(): Observable<any> {
    return new Observable(observer => {
      this.socket.on('workspace-change', (data) => observer.next(data));
    });
  }

  // Emit cursor position for collaborative editing
  emitCursorPosition(position: any, userId: string): void {
    this.socket.emit('cursor-position', { position, userId });
  }

  // Listen for cursor positions from other users
  onCursorPosition(): Observable<any> {
    return new Observable(observer => {
      this.socket.on('cursor-position', (data) => observer.next(data));
    });
  }

  // Join a collaboration room
  joinRoom(roomId: string, userId: string): void {
    this.socket.emit('join-room', { roomId, userId });
  }

  // Leave a collaboration room
  leaveRoom(roomId: string, userId: string): void {
    this.socket.emit('leave-room', { roomId, userId });
  }

  // Listen for room events
  onRoomEvent(): Observable<any> {
    return new Observable(observer => {
      this.socket.on('room-event', (data) => observer.next(data));
    });
  }

  // Generic method to emit events
  emit(event: string, data: any): void {
    this.socket.emit(event, data);
  }

  // Generic method to listen to events
  listen(event: string): Observable<any> {
    return new Observable(observer => {
      this.socket.on(event, (data) => observer.next(data));
    });
  }
}