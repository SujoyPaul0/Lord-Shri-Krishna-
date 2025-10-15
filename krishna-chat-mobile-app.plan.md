<!-- a1457995-eb81-4650-aa7d-ce6b173cc4a8 8d3b1c91-dcef-46ea-9a85-eb1451f672c8 -->
# Krishna Chat Mobile App

## Overview

Create a React Native mobile application that allows users to have spiritual conversations with Shri Krishna. The app will feature voice input in multiple Indian languages, text-based responses grounded in spiritual texts, and a visual representation of Shri Krishna.

## Tech Stack

- **Frontend**: React Native with Expo for cross-platform mobile development
- **UI Components**: React Native Paper or NativeBase for modern UI
- **Voice Input**: expo-speech / react-native-voice for speech-to-text
- **AI Backend**: 
  - Option 1: Ollama (local LLM server) with Llama 3 or DeepSeek
  - Option 2: Together AI / Groq API (free tier for open-source models)
- **Backend API**: Node.js/Express to handle LLM requests
- **Language Support**: Bengali, Hindi, English with language detection/translation

## Key Features

1. **Language Selection Screen**: Initial screen to choose preferred language (Bengali/Hindi/English)
2. **Main Chat Interface**: 

   - Krishna visual (animated GIF or static image) at top
   - Chat messages display area
   - Input box with voice button at bottom

3. **Voice Input**: Speech-to-text in selected language
4. **Krishna Persona**: System prompt engineered to respond as Shri Krishna with references to Bhagavad Gita, Mahabharata, and other texts

## Implementation Structure

### Mobile App Structure

```
/
├── App.js (main entry point)
├── package.json
├── app.json (Expo config)
├── src/
│   ├── screens/
│   │   ├── LanguageSelectionScreen.js
│   │   └── ChatScreen.js
│   ├── components/
│   │   ├── KrishnaAvatar.js
│   │   ├── ChatMessage.js
│   │   ├── VoiceInputButton.js
│   │   └── ChatInput.js
│   ├── services/
│   │   ├── aiService.js (LLM API calls)
│   │   └── voiceService.js (speech-to-text)
│   ├── utils/
│   │   └── krishnaPrompt.js (system prompt)
│   └── assets/
│       └── krishna.gif (or .png)
└── backend/
    ├── server.js
    ├── package.json
    └── prompts/
        └── krishnaPersona.js
```

## Implementation Steps

### Phase 1: Project Setup

- Initialize React Native project with Expo
- Set up project structure and install dependencies
- Create Node.js backend for LLM integration

### Phase 2: Language Selection

- Build language selection screen with Bengali/Hindi/English options
- Implement language state management (Context API or AsyncStorage)

### Phase 3: Chat Interface

- Design main chat screen with Krishna image/GIF at top
- Create chat message components with proper styling
- Implement scrollable message list

### Phase 4: Voice Input Integration

- Integrate speech-to-text library
- Add voice input button to chat input area
- Handle language-specific voice recognition

### Phase 5: AI Integration

- Set up backend server with Express
- Integrate Ollama or Together AI/Groq for open-source LLM access
- Create Krishna persona prompt with spiritual context
- Implement API endpoints for chat

### Phase 6: Connect Frontend to Backend

- Make API calls from mobile app to backend
- Handle loading states and errors
- Display Krishna's responses in chat

### Phase 7: Testing & Polish

- Test voice input in all three languages
- Verify spiritual accuracy of responses
- Polish UI/UX and animations

## Krishna Persona Prompt Strategy

The system prompt will instruct the LLM to:

- Respond as Lord Krishna would, with wisdom and compassion
- Reference Bhagavad Gita, Mahabharata, and other Hindu scriptures
- Provide spiritual guidance relevant to modern life
- Maintain a warm, loving, and wise tone
- Respond in the user's chosen language

## Deployment Considerations

- Backend can be deployed on free tier services (Render, Railway, Fly.io)
- For LLM: Use Groq API (free tier) or Together AI for hosted open-source models
- Mobile app can be built as APK for Android, and later submitted to app stores

### To-dos

- [ ] Initialize React Native Expo project and Node.js backend with folder structure
- [ ] Install required packages: React Native Paper, expo-speech, axios, express, and LLM client libraries
- [ ] Create language selection screen with Bengali/Hindi/English options
- [ ] Build main chat screen with Krishna avatar, message list, and input area
- [ ] Implement voice input button with speech-to-text functionality
- [ ] Create Express server with LLM integration (Ollama/Groq/Together AI)
- [ ] Design comprehensive Krishna persona system prompt with spiritual text references
- [ ] Connect mobile app to backend API and handle chat flow
- [ ] Test all languages, verify response quality, and polish UI