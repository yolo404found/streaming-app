import { useEffect, useRef } from 'react';
import io from 'socket.io-client';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from '../config';

export function useSocket(room: string) {
  const socketRef = useRef<any>(null);

  useEffect(() => {
    let mounted = true;
    
    const connectSocket = async () => {
      try {
        const token = await AsyncStorage.getItem('token');
        const socket = io(API_URL, { 
          transports: ['websocket'], 
          auth: { token } 
        });
        
        socketRef.current = socket;
        
        // Join the room
        socket.emit('join', room);
        
        // Handle connection events
        socket.on('connect', () => {
          console.log('Socket connected');
        });
        
        socket.on('disconnect', () => {
          console.log('Socket disconnected');
        });
        
        socket.on('connect_error', (error: any) => {
          console.error('Socket connection error:', error);
        });
        
      } catch (error) {
        console.error('Failed to connect socket:', error);
      }
    };

    if (mounted) {
      connectSocket();
    }

    return () => {
      mounted = false;
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
    };
  }, [room]);

  return socketRef;
}
