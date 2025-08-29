# Live Agora Streaming App

A React Native CLI application for real-time live streaming using Agora SDK and Socket.IO for chat functionality.

## Features

- 🔐 User authentication with JWT tokens
- 📱 Live streaming with camera and microphone
- 👥 Real-time chat during streams
- 📺 Watch live streams as a viewer
- 🎥 Go live as a broadcaster
- 💬 Socket.IO powered real-time messaging
- 📱 Cross-platform (iOS & Android)

## Prerequisites

- Node.js 16+ and npm/yarn
- React Native CLI
- Java JDK (for Android development)
- Android Studio with emulator or physical device
- Xcode + CocoaPods (for iOS development)
- Agora account with APP_ID

## Installation

1. **Clone and install dependencies:**
   ```bash
   cd mobile
   npm install
   ```

2. **iOS setup (macOS only):**
   ```bash
   cd ios && pod install && cd ..
   ```

3. **Configure Agora:**
   - Get your Agora APP_ID from [Agora Console](https://console.agora.io/)
   - Update `src/config.ts` with your APP_ID and backend API URL

## Configuration

Update `src/config.ts` with your settings:

```typescript
export const API_URL = "https://your-backend-api.com"; // your backend URL
export const AGORA_APP_ID = "YOUR_AGORA_APP_ID"; // from Agora Console
```

## Backend Requirements

Your backend must implement these endpoints:

- `POST /auth/login` - User authentication
- `GET /streams?status=live` - List live streams
- `POST /streams` - Create new stream
- `POST /agora/token` - Generate Agora channel tokens
- `GET /streams/{id}/chat` - Get chat history
- Socket.IO server for real-time chat

## Running the App

### Android
```bash
npx react-native run-android
```

### iOS
```bash
npx react-native run-ios
```

## Project Structure

```
src/
├── api/           # API client and interceptors
├── components/    # Reusable UI components
├── hooks/         # Custom React hooks
├── navigation/    # Navigation configuration
├── screens/       # App screens
│   ├── Auth/     # Authentication screens
│   ├── HomeScreen.tsx      # Stream listing
│   ├── WatchScreen.tsx     # Viewer mode
│   └── GoLiveScreen.tsx    # Broadcaster mode
├── utils/         # Utility functions
└── config.ts      # App configuration
```

## Key Components

### Authentication
- JWT token storage with AsyncStorage
- Automatic token injection in API requests
- Login screen with email/password

### Live Streaming
- **GoLive Screen**: Start broadcasting with camera preview
- **Watch Screen**: Join streams as a viewer
- **Agora Integration**: Native video/audio streaming
- **Permissions**: Camera and microphone access

### Real-time Chat
- **ChatBox Component**: Overlay chat during streams
- **Socket.IO Integration**: Real-time messaging
- **Message History**: Persistent chat storage
- **Optimistic Updates**: Instant message display

## Platform Permissions

### Android
- Camera access
- Microphone recording
- Network state
- Bluetooth (for audio devices)

### iOS
- Camera usage description
- Microphone usage description
- Info.plist configuration

## Development Workflow

1. **Setup**: Install dependencies and configure Agora
2. **Backend**: Ensure backend endpoints are working
3. **Testing**: Test with two devices (broadcaster + viewer)
4. **Debugging**: Check console logs for Agora events

## Troubleshooting

### Common Issues

1. **Black video screen:**
   - Check camera/microphone permissions
   - Verify Agora APP_ID and tokens
   - Check network connectivity

2. **Chat not working:**
   - Verify Socket.IO server is running
   - Check backend authentication
   - Review network requests

3. **Build errors:**
   - Run `cd ios && pod install` for iOS
   - Clean and rebuild: `npx react-native clean`

### Debug Tips

- Enable Agora logging: `engine.addListener('Warning', console.warn)`
- Check network tab for API calls
- Verify token generation on backend
- Test with physical devices for best results

## Production Checklist

- [ ] Secure backend endpoints
- [ ] Implement proper error handling
- [ ] Add loading states and error boundaries
- [ ] Test on multiple devices and network conditions
- [ ] Optimize video quality settings
- [ ] Implement proper cleanup and resource management

## Dependencies

- `react-native-agora`: Agora SDK for streaming
- `@react-navigation/native`: Navigation framework
- `socket.io-client`: Real-time chat
- `axios`: HTTP client
- `@react-native-async-storage/async-storage`: Token storage

## License

This project is licensed under the MIT License.
