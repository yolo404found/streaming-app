import React, {useEffect, useState} from 'react';
import { View, Text, Button, StyleSheet, Alert } from 'react-native';
import RtcEngine, { RtcLocalView, RtcRemoteView, VideoRenderMode, ClientRole } from 'react-native-agora';
import api from '../api/api';
import { createAgoraEngine, destroyAgoraEngine } from '../utils/agora';
import ChatBox from '../components/ChatBox';

interface WatchScreenProps {
  route: {
    params: {
      streamId: string;
      channelName: string;
    };
  };
  navigation: any;
}

export default function WatchScreen({ route, navigation }: WatchScreenProps) {
  const { streamId, channelName } = route.params;
  const [engine, setEngine] = useState<any>(null);
  const [remoteUid, setRemoteUid] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    
    const joinChannel = async () => {
      try {
        setIsLoading(true);
        
        // Get Agora token from backend
        const res = await api.post('/agora/token', { channelName, role: 'audience' });
        const token = res.data.token;
        
        // Create and configure Agora engine
        const eng = await createAgoraEngine();
        await eng.setClientRole(ClientRole.Audience);
        
        // Set up event listeners
        eng.addListener('UserJoined', (uid: number) => { 
          if (mounted) setRemoteUid(uid); 
        });
        
        eng.addListener('UserOffline', (uid: number) => { 
          if (mounted && remoteUid === uid) setRemoteUid(null); 
        });

        eng.addListener('Warning', (warn: any) => console.warn('Agora Warning:', warn));
        eng.addListener('Error', (err: any) => console.error('Agora Error:', err));

        // Join the channel
        await eng.joinChannel(token, channelName, null, 0);
        
        if (mounted) {
          setEngine(eng);
          setIsLoading(false);
        }
      } catch (error) {
        console.error('Failed to join channel:', error);
        if (mounted) {
          Alert.alert('Error', 'Failed to join the stream. Please try again.');
          setIsLoading(false);
        }
      }
    };

    joinChannel();

    return () => {
      mounted = false;
      if (engine) {
        engine.leaveChannel();
        destroyAgoraEngine();
      }
    };
  }, [channelName]);

  const leaveStream = () => {
    navigation.goBack();
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Joining stream...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.info}>Watching {channelName}</Text>
        <Button title="Leave" onPress={leaveStream} />
      </View>
      
      <View style={styles.videoContainer}>
        {remoteUid ? (
          <RtcRemoteView.SurfaceView 
            style={styles.full} 
            uid={remoteUid} 
            channelId={channelName} 
            renderMode={VideoRenderMode.Hidden} 
          />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>Waiting for streamer...</Text>
            <Text style={styles.placeholderSubtext}>The stream will appear here when the broadcaster joins</Text>
          </View>
        )}
      </View>

      <ChatBox streamId={streamId} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#000' 
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'rgba(0,0,0,0.8)'
  },
  info: { 
    color: '#fff', 
    fontSize: 16,
    fontWeight: '600'
  },
  videoContainer: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  full: { 
    width: '100%', 
    height: '100%' 
  },
  placeholder: {
    alignItems: 'center',
    padding: 20
  },
  placeholderText: { 
    color: '#fff',
    fontSize: 18,
    marginBottom: 8
  },
  placeholderSubtext: {
    color: '#ccc',
    fontSize: 14,
    textAlign: 'center'
  },
  loadingText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 100
  }
});
