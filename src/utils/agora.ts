import RtcEngine, { ChannelProfile, ClientRole } from 'react-native-agora';
import { AGORA_APP_ID } from '../config';

// create engine once and reuse
let engine: any = null;

export async function createAgoraEngine() {
  if (engine) return engine;
  engine = await RtcEngine.create(AGORA_APP_ID);
  await engine.enableVideo();
  await engine.setChannelProfile(ChannelProfile.LiveBroadcasting);
  return engine;
}

export async function destroyAgoraEngine() {
  if (engine) {
    await engine.destroy();
    engine = null;
  }
}
