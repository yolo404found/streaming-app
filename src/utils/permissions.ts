import { Platform, PermissionsAndroid } from 'react-native';

export async function requestCameraAndAudioPermissions() {
  if (Platform.OS === 'android') {
    const camera = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA);
    const audio = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.RECORD_AUDIO);
    return camera === PermissionsAndroid.RESULTS.GRANTED && audio === PermissionsAndroid.RESULTS.GRANTED;
  }
  // iOS: adding keys to Info.plist is usually enough; the SDK will prompt
  return true;
}
