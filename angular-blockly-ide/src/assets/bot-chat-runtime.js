// =============================================
// BOT CHAT SYSTEM - RUNTIME CLASSES
// =============================================

/**
 * ChatMessage - Represents a chat message with metadata
 */
class ChatMessage {
  constructor(text, author = 'Anonymous', type = 'text') {
    this.text = text;
    this.author = author;
    this.type = type;
    this.timestamp = new Date().toISOString();
    this.id = Math.random().toString(36).substr(2, 9);
    this.data = {};
  }

  toJSON() {
    return {
      id: this.id,
      text: this.text,
      author: this.author,
      type: this.type,
      timestamp: this.timestamp,
      data: this.data
    };
  }

  static fromJSON(json) {
    const message = new ChatMessage(json.text, json.author, json.type);
    message.id = json.id;
    message.timestamp = json.timestamp;
    message.data = json.data || {};
    return message;
  }
}

/**
 * ChatChannel - Socket.IO channel wrapper for real communication
 */
class ChatChannel {
  constructor(serverUrl = 'http://localhost:3001') {
    this.serverUrl = serverUrl;
    this.socket = null;
    this.connected = false;
    this.currentRoom = null;
    this.messageHandlers = new Map();
    this.connectionHandlers = [];
    
    console.log(`🔌 Creating chat channel to ${serverUrl}`);
  }

  connect() {
    try {
      // Use the global io from Socket.IO client
      if (typeof io !== 'undefined') {
        this.socket = io(this.serverUrl, {
          transports: ['websocket', 'polling'],
          upgrade: true,
          rememberUpgrade: true
        });

        this.socket.on('connect', () => {
          this.connected = true;
          console.log(`✅ Connected to chat server at ${this.serverUrl}`);
          this.connectionHandlers.forEach(handler => handler(true));
        });

        this.socket.on('disconnect', () => {
          this.connected = false;
          console.log(`❌ Disconnected from chat server`);
          this.connectionHandlers.forEach(handler => handler(false));
        });

        this.socket.on('connect_error', (error) => {
          console.error('🔴 Connection error:', error.message);
          this.connected = false;
        });

        // Handle incoming messages
        this.socket.on('message', (data) => {
          const message = ChatMessage.fromJSON(data);
          console.log(`📨 Received message from ${message.author}: ${message.text}`);
          
          // Trigger message handlers
          if (this.messageHandlers.has('message')) {
            this.messageHandlers.get('message').forEach(handler => {
              handler(message);
            });
          }
        });

        // Handle room events
        this.socket.on('room-joined', (roomName) => {
          console.log(`🏠 Joined room: ${roomName}`);
          this.currentRoom = roomName;
        });

        this.socket.on('room-left', (roomName) => {
          console.log(`🚪 Left room: ${roomName}`);
          if (this.currentRoom === roomName) {
            this.currentRoom = null;
          }
        });

      } else {
        console.error('❌ Socket.IO client not available. Make sure to include the Socket.IO script.');
        // Fallback for testing without actual server
        this.connected = true;
        console.log('⚠️  Running in simulation mode - messages will be logged only');
      }
    } catch (error) {
      console.error('🔴 Failed to connect:', error);
    }
  }

  disconnect() {
    if (this.socket && this.connected) {
      this.socket.disconnect();
      this.connected = false;
      console.log('🔌 Disconnected from chat channel');
    }
  }

  send(message) {
    if (!message instanceof ChatMessage) {
      console.error('❌ Invalid message type - must be ChatMessage instance');
      return;
    }

    if (this.connected && this.socket) {
      this.socket.emit('message', message.toJSON());
      console.log(`📤 Sent message: "${message.text}" by ${message.author}`);
    } else {
      console.log(`📤 [SIMULATION] Sent message: "${message.text}" by ${message.author}`);
    }
  }

  on(event, handler) {
    if (!this.messageHandlers.has(event)) {
      this.messageHandlers.set(event, []);
    }
    this.messageHandlers.get(event).push(handler);
    console.log(`👂 Added listener for "${event}" event`);
  }

  joinRoom(roomName) {
    if (this.connected && this.socket) {
      this.socket.emit('join-room', roomName);
      console.log(`🏠 Attempting to join room: ${roomName}`);
    } else {
      console.log(`🏠 [SIMULATION] Joined room: ${roomName}`);
      this.currentRoom = roomName;
    }
  }

  leaveRoom(roomName) {
    if (this.connected && this.socket) {
      this.socket.emit('leave-room', roomName);
      console.log(`🚪 Left room: ${roomName}`);
    } else {
      console.log(`🚪 [SIMULATION] Left room: ${roomName}`);
      if (this.currentRoom === roomName) {
        this.currentRoom = null;
      }
    }
  }

  broadcast(roomName, message) {
    if (!message instanceof ChatMessage) {
      console.error('❌ Invalid message type for broadcast');
      return;
    }

    if (this.connected && this.socket) {
      this.socket.emit('broadcast', { room: roomName, message: message.toJSON() });
      console.log(`📢 Broadcasting to room "${roomName}": ${message.text}`);
    } else {
      console.log(`📢 [SIMULATION] Broadcasting to room "${roomName}": ${message.text}`);
    }
  }
}

/**
 * ChatBot - Intelligent bot that can respond to commands
 */
class ChatBot {
  constructor(name = 'ChatBot') {
    this.name = name;
    this.avatar = '🤖';
    this.commands = new Map();
    this.defaultResponse = 'Hello! I\'m a chatbot. Try typing /help to see available commands.';
    
    console.log(`🤖 Bot "${this.name}" created`);
    
    // Add default help command
    this.onCommand('/help', (message, channel) => {
      const helpMessage = new ChatMessage(
        `Available commands: ${Array.from(this.commands.keys()).join(', ')}`,
        this.name,
        'bot'
      );
      channel.send(helpMessage);
    });
  }

  setName(newName) {
    console.log(`🤖 Bot renamed from "${this.name}" to "${newName}"`);
    this.name = newName;
    return this;
  }

  setAvatar(newAvatar) {
    this.avatar = newAvatar;
    console.log(`🤖 Bot avatar set to ${newAvatar}`);
    return this;
  }

  onCommand(command, handler) {
    this.commands.set(command, handler);
    console.log(`🤖 Bot registered command: ${command}`);
    return this;
  }

  respond(channel, messageOrText) {
    let message;
    
    if (typeof messageOrText === 'string') {
      message = new ChatMessage(messageOrText, this.name, 'bot');
    } else if (messageOrText instanceof ChatMessage) {
      message = messageOrText;
      message.author = this.name;
      message.type = 'bot';
    } else {
      console.error('❌ Invalid message type for bot response');
      return;
    }

    channel.send(message);
    console.log(`🤖 Bot responded: "${message.text}"`);
  }

  processMessage(message, channel) {
    if (!message instanceof ChatMessage) {
      console.error('❌ Invalid message type for processing');
      return;
    }

    // Check if message starts with a command
    const text = message.text.trim();
    
    for (const [command, handler] of this.commands) {
      if (text.startsWith(command)) {
        console.log(`🤖 Bot processing command: ${command}`);
        handler(message, channel);
        return;
      }
    }

    // No command found, send default response
    const defaultMsg = new ChatMessage(this.defaultResponse, this.name, 'bot');
    channel.send(defaultMsg);
  }
}

/**
 * ChatRoom - Represents a chat room with users
 */
class ChatRoom {
  constructor(name) {
    this.name = name;
    this.users = new Set();
    this.messages = [];
    this.maxMessages = 100;
    
    console.log(`🏠 Room "${this.name}" created`);
  }

  join(username) {
    this.users.add(username);
    console.log(`👤 User "${username}" joined room "${this.name}"`);
    
    const joinMessage = new ChatMessage(
      `${username} joined the room`,
      'System',
      'system'
    );
    this.addMessage(joinMessage);
    return this;
  }

  leave(username) {
    if (this.users.has(username)) {
      this.users.delete(username);
      console.log(`👤 User "${username}" left room "${this.name}"`);
      
      const leaveMessage = new ChatMessage(
        `${username} left the room`,
        'System',
        'system'
      );
      this.addMessage(leaveMessage);
    }
    return this;
  }

  getUsers() {
    return Array.from(this.users);
  }

  addMessage(message) {
    if (message instanceof ChatMessage) {
      this.messages.push(message);
      
      // Keep only recent messages
      if (this.messages.length > this.maxMessages) {
        this.messages = this.messages.slice(-this.maxMessages);
      }
    }
  }

  sendToAll(message) {
    if (!message instanceof ChatMessage) {
      console.error('❌ Invalid message type for room broadcast');
      return;
    }

    this.addMessage(message);
    console.log(`🏠 Room "${this.name}" broadcasting: "${message.text}" from ${message.author}`);
    
    // In a real implementation, this would notify all connected users
    // For now, we just log it
    console.log(`📢 Message sent to ${this.users.size} users in room "${this.name}"`);
  }

  getRecentMessages(count = 10) {
    return this.messages.slice(-count);
  }
}

// =============================================
// GLOBAL SETUP FOR SOCKET.IO
// =============================================

// Add Socket.IO script dynamically if not present
if (typeof io === 'undefined') {
  console.log('📦 Loading Socket.IO client library...');
  
  const script = document.createElement('script');
  script.src = 'https://cdn.socket.io/4.7.2/socket.io.min.js';
  script.onload = () => {
    console.log('✅ Socket.IO client loaded successfully');
  };
  script.onerror = () => {
    console.warn('⚠️  Could not load Socket.IO client - running in simulation mode');
  };
  document.head.appendChild(script);
}

// Make classes available globally
window.ChatMessage = ChatMessage;
window.ChatChannel = ChatChannel;
window.ChatBot = ChatBot;
window.ChatRoom = ChatRoom;

console.log('🚀 Bot Chat System runtime loaded successfully!');