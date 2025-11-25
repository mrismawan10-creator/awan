# AI Mentor Chat - Implementation Guide

## Overview
This chat application integrates with n8n workflows to provide AI-powered mentoring with multiple learning methods.

## Features Implemented

### ✅ Core Components
- **ChatWindow**: Displays conversation history with auto-scroll
- **ChatInput**: Textarea with send button (supports Enter key)
- **MessageBubble**: User and AI message bubbles with timestamps
- **ChatHeader**: Method selector and action buttons
- **TypingIndicator**: Animated "AI is typing" indicator

### ✅ State Management (Zustand)
- **useChatStore**: Manages messages and typing state
- **useMethodStore**: Manages selected learning method
- **useSessionStore**: Manages user session with persistence

### ✅ Features
1. **Chat with AI**: Send messages to n8n webhook and receive responses
2. **Multiple Methods**: 
   - Journal Assistant
   - Feynman Method
   - Hegelian Method
   - Socratic Method
3. **Create Summary**: Generate document summaries via webhook
4. **Text-to-Speech**: Convert AI messages to voice notes
5. **Session Management**: Reset session and clear chat history

## Environment Variables

Add to your `.env.local`:

```env
NEXT_PUBLIC_WEBHOOK_URL=https://n8n-ihbhyal9odxn.budi.sumopod.my.id/webhook/AI-Mentor
NEXT_PUBLIC_SUMMARY_URL=https://n8n-ihbhyal9odxn.budi.sumopod.my.id/webhook/summary
NEXT_PUBLIC_TTS_URL=https://n8n-ihbhyal9odxn.budi.sumopod.my.id/webhook/text-to-speech-voice-note
```

## API Integration

### 1. Chat Endpoint
**URL**: `NEXT_PUBLIC_WEBHOOK_URL`

**Request**:
```json
{
  "message": "User's message",
  "user_id": "unique-session-id",
  "method": "journal assistant"
}
```

**Response** (flexible parsing):
- JSON object: `{ "message": "AI response" }`
- JSON array: `[{ "message": "AI response" }]`
- Plain text: `"AI response"`

### 2. Summary Endpoint
**URL**: `NEXT_PUBLIC_SUMMARY_URL`

**Request**:
```json
{
  "user_id": "unique-session-id",
  "method": "feynman method"
}
```

**Response**:
```json
{
  "message": "Summary created: https://link-to-summary.pdf"
}
```

### 3. Text-to-Speech Endpoint
**URL**: `NEXT_PUBLIC_TTS_URL`

**Request**:
```json
{
  "user_id": "unique-session-id",
  "message": "Text to convert to speech"
}
```

**Response**:
```json
{
  "url": "https://audio-url.mp3"
}
```

## Usage

### Access the Chat
Navigate to `/chat` in your browser.

### Send Messages
1. Type your message in the input field
2. Press Enter or click the Send button
3. AI will respond based on the selected method

### Change Method
Click on any method button in the header:
- Journal Assistant
- Feynman Method
- Hegelian Method
- Socratic Method

### Create Summary
Click the "Summary" button in the header to generate a document summary.

### Convert to Voice
Click the 🔊 icon on any AI message to convert it to audio.

### Reset Session
Click the "Reset" button to clear all messages and start a new session.

## Error Handling

- **Network Errors**: Shows toast notification "Koneksi gagal, coba lagi"
- **Parse Errors**: Falls back to plain text response
- **Failed Requests**: Displays error message in chat

## UI/UX Features

- **Glassmorphic Design**: Modern, clean interface
- **Dark Mode Support**: Automatically adapts to system theme
- **Responsive Layout**: Works on mobile and desktop
- **Auto-scroll**: Messages automatically scroll to bottom
- **Typing Indicator**: Shows when AI is processing
- **Toast Notifications**: Success/error feedback

## File Structure

```
src/
├── app/
│   └── chat/
│       └── page.tsx          # Main chat page
├── components/
│   ├── ChatWindow.tsx        # Message display
│   ├── ChatInput.tsx         # Input field
│   ├── MessageBubble.tsx     # Message bubble
│   ├── ChatHeader.tsx        # Header with controls
│   └── TypingIndicator.tsx   # Typing animation
└── store/
    ├── useChatStore.ts       # Chat state
    ├── useMethodStore.ts     # Method state
    └── useSessionStore.ts    # Session state
```

## Dependencies

- `zustand`: State management
- `sonner`: Toast notifications
- `lucide-react`: Icons

## Next Steps

To enhance the application:
1. Add streaming responses (SSE)
2. Implement chat history persistence
3. Add voice-to-text input
4. Add document upload functionality
5. Implement context switching for different document sources
