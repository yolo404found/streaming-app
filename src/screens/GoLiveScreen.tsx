import React, {useEffect, useState} from 'react';
import { View, Text, Button, StyleSheet, TextInput, Alert } from 'react-native';
import RtcEngine, { RtcLocalView, VideoRenderMode, ClientRole } from 'react-native-agora';
import api from '../api/api';
import { createAgoraEngine, destroyAgoraEngine } from '../utils/agora';
import { requestCameraAndAudioPermissions } from '../utils/permissions';

interface GoLiveScreenProps {
  navigation: any;
}

export default function GoLiveScreen({ navigation }: GoLiveScreenProps) {
  const [engine, setEngine] = useState<any>(null);
  const [streamTitle, setStreamTitle] = useState('My Live Stream');
  const [isStarting, setIsStarting] = useState(false);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    return () => {
      if (engine) {
        engine.leaveChannel();
        destroyAgoraEngine();
      }
    };
  }, []);

  const startStream = async () => {
    if (!streamTitle.trim()) {
      Alert.alert('Error', 'Please enter a stream title');
      return;
    }

    try {
      setIsStarting(true);

      // Request permissions first
      const perms = await requestCameraAndAudioPermissions();
      if (!perms) {
        Alert.alert('Permissions Required', 'Camera and microphone permissions are required to go live');
        setIsStarting(false);
        return;
      }

      // Generate unique channel name
      const channelName = `stream_${Date.now()}`;

      // Create stream on backend
      const createRes = await api.post('/streams', { 
        title: streamTitle.trim(), 
        channelName 
      });

      // Get Agora token for publisher role
      const tokenRes = await api.post('/agora/token', { 
        channelName, 
        role: 'publisher' 
      });
      const token = tokenRes.data.token;

      // Create and configure Agora engine
      const eng = await createAgoraEngine();
      await eng.setClientRole(ClientRole.Broadcaster);
      
      // Start preview and join channel
      await eng.startPreview();
      await eng.joinChannel(token, channelName, null, 0);

      // Set up event listeners
      eng.addListener('Warning', (warn: any) => console.warn('Agora Warning:', warn));
      eng.addListener('Error', (err: any) => console.error('Agora Error:', err));

      setEngine(eng);
      setIsLive(true);
      setIsStarting(false);

      Alert.alert('Success', 'You are now live!', [
        { text: 'OK' }
      ]);

    } catch (error) {
      console.error('Failed to start stream:', error);
      Alert.alert('Error', 'Failed to start stream. Please try again.');
      setIsStarting(false);
    }
  };

  const endStream = async () => {
    try {
      if (engine) {
        await engine.leaveChannel();
        destroyAgoraEngine();
        setEngine(null);
      }
      setIsLive(false);
      navigation.goBack();
    } catch (error) {
      console.error('Error ending stream:', error);
      navigation.goBack();
    }
  };

  return (
    <View style={styles.container}>
      {!isLive ? (
        <View style={styles.setupContainer}>
          <Text style={styles.title}>Go Live</Text>
          <Text style={styles.subtitle}>Start your live stream</Text>
          
          <TextInput
            value={streamTitle}
            onChangeText={setStreamTitle}
            style={styles.input}
            placeholder="Enter stream title"
            maxLength={100}
          />
          
          <Button 
            title={isStarting ? "Starting..." : "Start Stream"} 
            onPress={startStream}
            disabled={isStarting}
          />
        </View>
      ) : (
        <View style={styles.liveContainer}>
          <View style={styles.header}>
            <Text style={styles.liveText}>🔴 LIVE</Text>
            <Text style={styles.streamTitle}>{streamTitle}</Text>
          </View>
          
          <RtcLocalView.SurfaceView style={styles.preview} />
          
          <View style={styles.controls}>
            <Button title="End Stream" onPress={endStream} color="#ff4444" />
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({ 
  container: {
    flex: 1, 
    backgroundColor: '#000'
  },
  setupContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff'
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 32
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 24,
    fontSize: 16
  },
  liveContainer: {
    flex: 1
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'rgba(0,0,0,0.8)'
  },
  liveText: {
    color: '#ff4444',
    fontSize: 16,
    fontWeight: 'bold'
  },
  streamTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600'
  },
  preview: {
    flex: 1
  },
  controls: {
    padding: 16,
    backgroundColor: 'rgba(0,0,0,0.8)'
  }
});
