# Android Setup Guide for Live Agora Streaming App

This guide covers the Android-specific setup for the React Native + Agora streaming application.

## Prerequisites

- Android Studio (latest version)
- Java JDK 11 or higher
- Android SDK (API level 24+)
- Physical Android device or emulator with API 24+

## Current Configuration Status ✅

### ✅ Dependencies Installed
- `react-native-agora` - Agora SDK for streaming
- `@react-navigation/native` - Navigation framework
- `socket.io-client` - Real-time chat
- `axios` - HTTP client
- `@react-native-async-storage/async-storage` - Token storage

### ✅ Android Permissions Configured
- Camera access
- Microphone recording
- Network state
- Bluetooth (for audio devices)
- Internet access

### ✅ Android Manifest Updated
- All necessary permissions added
- Hardware features declared (camera, microphone)

## Running on Android

### 1. Start Metro Bundler
```bash
npm start
# or
npx react-native start
```

### 2. Run on Android Device/Emulator
```bash
npm run android
# or
npx react-native run-android
```

## Testing the App

### First Run
1. App will start with Login screen
2. Enter any email/password (backend not connected yet)
3. Navigate to Home screen
4. Try "Go Live" button (will request camera/mic permissions)

### Testing Streaming
1. **Broadcaster (Go Live):**
   - Tap "Go Live" button
   - Grant camera and microphone permissions
   - Enter stream title
   - Tap "Start Stream"
   - Camera preview should appear

2. **Viewer (Watch):**
   - From Home screen, tap on a stream
   - Should navigate to Watch screen
   - Will show "Waiting for streamer" message

## Common Android Issues & Solutions

### 1. Camera Permission Denied
- Go to Settings > Apps > Your App > Permissions
- Enable Camera and Microphone manually

### 2. Black Video Screen
- Check if camera permission is granted
- Verify Agora APP_ID in `src/config.ts`
- Check console logs for Agora errors

### 3. Build Errors
```bash
# Clean and rebuild
cd android
./gradlew clean
cd ..
npx react-native run-android
```

### 4. Metro Bundler Issues
```bash
# Clear Metro cache
npx react-native start --reset-cache
```

## Development Tips

### Debug Logs
- Use `adb logcat` to view Android logs
- Check Metro bundler console for JavaScript errors
- Enable Agora logging in code:
  ```typescript
  engine.addListener('Warning', console.warn);
  engine.addListener('Error', console.error);
  ```

### Testing on Physical Device
- Enable USB debugging
- Connect device via USB
- Run `adb devices` to verify connection
- Use `npx react-native run-android --deviceId=<device-id>`

### Performance Optimization
- Use physical device for best performance
- Emulator may have limited camera/microphone support
- Close other apps to free up resources

## Next Steps

1. **Configure Backend:**
   - Update `src/config.ts` with your API URL
   - Implement backend endpoints for auth and streaming

2. **Get Agora Credentials:**
   - Sign up at [Agora Console](https://console.agora.io/)
   - Get your APP_ID
   - Update `src/config.ts` with APP_ID

3. **Test Full Flow:**
   - Start backend server
   - Test login functionality
   - Test live streaming between two devices

## Troubleshooting

If you encounter issues:

1. Check the [React Native troubleshooting guide](https://reactnative.dev/docs/troubleshooting)
2. Verify all dependencies are properly installed
3. Check Android Studio for build errors
4. Ensure device/emulator has API level 24+
5. Verify camera and microphone work in other apps

## Support

- React Native: [docs](https://reactnative.dev/)
- Agora: [docs](https://docs.agora.io/)
- React Navigation: [docs](https://reactnavigation.org/)
