# Angular Blockly IDE

## Overview
A visual programming IDE built with Angular that combines Blockly for visual programming, Monaco Editor for code editing, and Socket.io for real-time collaboration. This application allows users to create programs using drag-and-drop blocks and see the generated JavaScript code in real-time.

## Current State
✅ **Fully Functional Application**
- Angular 20+ application with modern standalone components
- Integrated Blockly workspace with comprehensive toolbox
- Monaco Editor for JavaScript code visualization and editing
- Socket.io client for real-time collaboration features
- Project file loading/saving functionality (.xml format)
- Responsive design suitable for development workflows

## Features

### Visual Programming
- **Blockly Integration**: Full-featured visual programming environment
- **Comprehensive Toolbox**: Logic, loops, math, text, variables, and functions
- **Real-time Code Generation**: Instant JavaScript code generation from blocks
- **Project Management**: Load/save Blockly projects as XML files

### Code Editor
- **Monaco Editor**: Professional code editor with syntax highlighting
- **JavaScript Execution**: Execute generated code directly in the browser
- **Code Formatting**: Built-in code formatting capabilities
- **Dark Theme**: Custom dark theme for better coding experience

### Collaboration Features
- **Socket.io Integration**: Real-time collaboration support
- **Room-based Collaboration**: Join/leave collaboration rooms
- **Workspace Synchronization**: Share block changes across users
- **Connection Status**: Visual connection status indicator

### User Interface
- **Split Panel Layout**: Blockly on left, Monaco Editor on right
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Clean, professional interface with intuitive controls
- **Header Controls**: Easy access to file operations and collaboration

## Project Architecture

### Dependencies
- **Core Framework**: Angular 20+ with standalone components
- **Visual Programming**: Blockly ^12.3.0 with JavaScript generator
- **Code Editor**: Monaco Editor with TypeScript definitions
- **Real-time Communication**: Socket.io-client ^4.7.2
- **Reactive Programming**: RxJS ^7.8.1

### Component Structure
```
src/app/
├── blockly-workspace/          # Blockly visual programming component
│   ├── blockly-workspace.component.ts
│   ├── blockly-workspace.component.html
│   └── blockly-workspace.component.css
├── monaco-editor/              # Monaco code editor component
│   ├── monaco-editor.component.ts
│   ├── monaco-editor.component.html
│   └── monaco-editor.component.css
├── socket.service.ts           # Socket.io service for collaboration
├── app.ts                      # Main application component
├── app.html                    # Main application template
└── app.css                     # Main application styles
```

### Key Features Implementation
- **Blockly Workspace**: Custom toolbox with categories, real-time code generation
- **Monaco Editor**: Professional JavaScript editor with execution capabilities
- **Socket Service**: Real-time collaboration with room management
- **File Operations**: XML project loading/saving with browser download
- **Responsive Layout**: CSS Grid/Flexbox for optimal screen usage

## Recent Changes
- **2025-01-21**: Initial project setup with Angular 20
- **2025-01-21**: Integrated Blockly 12.3.0 with comprehensive toolbox
- **2025-01-21**: Added Monaco Editor with JavaScript execution
- **2025-01-21**: Implemented Socket.io client for real-time collaboration
- **2025-01-21**: Created responsive IDE interface with split panels
- **2025-01-21**: Added project file loading/saving functionality

## Development Configuration
- **Server**: Angular CLI dev server on port 5000
- **Host Configuration**: Configured for Replit environment (0.0.0.0, allowedHosts: all)
- **Build Configuration**: Optimized for development with source maps
- **Style System**: CSS with global styles and component-specific styles

## Usage Instructions

### Getting Started
1. The application starts with an empty Blockly workspace
2. Drag blocks from the toolbox to create your program
3. Generated JavaScript code appears automatically in the Monaco Editor
4. Use the Execute button to run your code

### File Operations
- **Load Project**: Click "Load Project" to load a Blockly XML file
- **Save Project**: Click "Save Project" to download current workspace as XML
- **Clear Workspace**: Click "Clear" to start with a fresh workspace

### Collaboration
- **Connect**: Click "Connect" to join the default collaboration room
- **Real-time Sync**: Changes to blocks are shared with other connected users
- **User Identification**: Each user gets a unique ID for collaboration tracking

## User Preferences
- Modern Angular development with standalone components
- Professional IDE-style interface design
- Real-time collaboration capabilities
- Visual programming with immediate code feedback
- Clean, maintainable code structure

## Technical Notes
- Uses Angular's signal-based reactivity for state management
- Implements proper lifecycle management for Socket.io connections
- Monaco Editor configured with comprehensive IntelliSense
- Blockly configured with media files from CDN
- Responsive design with CSS Grid and Flexbox
- Proper error handling for file operations and code execution

## Deployment
Ready for deployment with production build configuration. The application serves on port 5000 and includes all necessary dependencies for a complete visual programming IDE experience.