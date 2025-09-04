import { TestBed } from '@angular/core/testing';
import { SocketService } from './socket.service';

// Mock para socket.io-client
const mockSocket = {
  on: jest.fn(),
  emit: jest.fn(),
  connect: jest.fn(),
  disconnect: jest.fn(),
  connected: false,
  off: jest.fn()
};

jest.mock('socket.io-client', () => ({
  io: jest.fn(() => mockSocket)
}));

describe('SocketService', () => {
  let service: SocketService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SocketService);
    
    // Reset mocks
    jest.clearAllMocks();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('Connection Management', () => {
    it('should connect to socket server', () => {
      service.connect();
      expect(mockSocket.connect).toHaveBeenCalled();
    });

    it('should disconnect from socket server', () => {
      service.disconnect();
      expect(mockSocket.disconnect).toHaveBeenCalled();
    });

    it('should return connected status', () => {
      mockSocket.connected = true;
      expect(service.isConnected()).toBe(true);
      
      mockSocket.connected = false;
      expect(service.isConnected()).toBe(false);
    });
  });

  describe('Event Management', () => {
    it('should register event listeners', () => {
      const callback = jest.fn();
      service.on('test-event', callback);
      
      expect(mockSocket.on).toHaveBeenCalledWith('test-event', callback);
    });

    it('should emit events with data', () => {
      const testData = { message: 'test' };
      service.emit('test-event', testData);
      
      expect(mockSocket.emit).toHaveBeenCalledWith('test-event', testData);
    });

    it('should remove event listeners', () => {
      const callback = jest.fn();
      service.off('test-event', callback);
      
      expect(mockSocket.off).toHaveBeenCalledWith('test-event', callback);
    });
  });

  describe('Real-time Collaboration', () => {
    it('should handle workspace changes', () => {
      const workspaceData = { xml: '<xml></xml>', userId: 'test-user' };
      service.emit('workspace-change', workspaceData);
      
      expect(mockSocket.emit).toHaveBeenCalledWith('workspace-change', workspaceData);
    });

    it('should handle user join/leave events', () => {
      const userData = { userId: 'test-user', username: 'Test User' };
      
      service.emit('user-joined', userData);
      expect(mockSocket.emit).toHaveBeenCalledWith('user-joined', userData);
      
      service.emit('user-left', userData);
      expect(mockSocket.emit).toHaveBeenCalledWith('user-left', userData);
    });

    it('should handle room management', () => {
      const roomData = { roomId: 'test-room', userId: 'test-user' };
      
      service.emit('join-room', roomData);
      expect(mockSocket.emit).toHaveBeenCalledWith('join-room', roomData);
      
      service.emit('leave-room', roomData);
      expect(mockSocket.emit).toHaveBeenCalledWith('leave-room', roomData);
    });
  });

  describe('Error Handling', () => {
    it('should handle connection errors', () => {
      const callback = jest.fn();
      service.on('connect_error', callback);
      
      expect(mockSocket.on).toHaveBeenCalledWith('connect_error', callback);
    });

    it('should handle disconnection events', () => {
      const callback = jest.fn();
      service.on('disconnect', callback);
      
      expect(mockSocket.on).toHaveBeenCalledWith('disconnect', callback);
    });
  });
});