# Android Test Guide

## Quick Test Steps

### 1. Verify Dependencies
```bash
# Check if all packages are installed
npm list react-native-agora
npm list @react-navigation/native
npm list socket.io-client
```

### 2. Start Metro Bundler
```bash
npm start
# Keep this running in one terminal
```

### 3. Test Android Build
```bash
# In a new terminal
npm run android
```

### 4. Expected Behavior
- App should install on device/emulator
- Login screen should appear
- Navigation should work between screens
- Camera permissions should be requested when going live

## Testing Checklist

### ✅ Basic Navigation
- [ ] App launches to Login screen
- [ ] Can navigate to Home screen
- [ ] Can navigate to Go Live screen
- [ ] Can navigate to Watch screen

### ✅ Permissions
- [ ] Camera permission requested
- [ ] Microphone permission requested
- [ ] Permissions granted successfully

### ✅ UI Components
- [ ] Login form displays correctly
- [ ] Home screen shows "Go Live" button
- [ ] Stream list displays (empty initially)
- [ ] Chat box component renders

### ✅ Error Handling
- [ ] App doesn't crash without backend
- [ ] Error messages display appropriately
- [ ] Graceful fallbacks for missing data

## Common Test Scenarios

### Test 1: Fresh Install
1. Uninstall app from device
2. Run `npm run android`
3. Grant permissions when prompted
4. Navigate through all screens

### Test 2: Camera Access
1. Go to "Go Live" screen
2. Tap "Start Stream"
3. Verify camera preview appears
4. Check microphone access

### Test 3: Navigation Flow
1. Login → Home → Go Live → Back
2. Home → Watch (with mock data)
3. Verify back navigation works

## Debug Commands

### View Android Logs
```bash
adb logcat | grep -E "(ReactNativeJS|Agora|Error|Exception)"
```

### Clear App Data
```bash
adb shell pm clear com.mobile
```

### Restart Metro
```bash
# Stop Metro (Ctrl+C)
# Clear cache and restart
npx react-native start --reset-cache
```

## Performance Notes

- **Physical Device**: Best performance, full camera/mic support
- **Emulator**: Limited camera support, may have performance issues
- **Debug Mode**: Slower than release builds

## Next Steps After Testing

1. **Fix any issues** found during testing
2. **Configure backend** with real API endpoints
3. **Get Agora credentials** and update config
4. **Test real streaming** between two devices
5. **Implement error handling** for production use
