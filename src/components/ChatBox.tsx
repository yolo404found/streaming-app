import React, {useEffect, useState} from 'react';
import { View, TextInput, Button, FlatList, Text, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useSocket } from '../hooks/useSocket';
import api from '../api/api';

interface ChatBoxProps {
  streamId: string;
}

interface Message {
  id: string;
  content: string;
  author: {
    displayName: string;
  };
  timestamp: string;
}

export default function ChatBox({ streamId }: ChatBoxProps) {
  const socketRef = useSocket(`stream:${streamId}`);
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load chat history
    const loadChatHistory = async () => {
      try {
        const res = await api.get(`/streams/${streamId}/chat?limit=50`);
        setMessages(res.data || []);
      } catch (error) {
        console.error('Failed to load chat history:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadChatHistory();
  }, [streamId]);

  useEffect(() => {
    const socket = socketRef.current;
    if (!socket) return;

    // Listen for new messages
    socket.on('chat:new', (message: Message) => {
      setMessages((prev) => [message, ...prev]);
    });

    // Listen for chat history updates
    socket.on('chat:history', (history: Message[]) => {
      setMessages(history);
    });

    return () => {
      socket.off('chat:new');
      socket.off('chat:history');
    };
  }, [socketRef.current]);

  const sendMessage = () => {
    if (!text.trim() || !socketRef.current) return;

    const messageData = {
      streamId,
      content: text.trim(),
      timestamp: new Date().toISOString()
    };

    // Emit the message
    socketRef.current.emit('chat:new', messageData);
    
    // Optimistically add to local state
    const optimisticMessage: Message = {
      id: `temp_${Date.now()}`,
      content: text.trim(),
      author: { displayName: 'You' },
      timestamp: new Date().toISOString()
    };
    
    setMessages((prev) => [optimisticMessage, ...prev]);
    setText('');
  };

  const renderMessage = ({ item }: { item: Message }) => (
    <View style={styles.messageContainer}>
      <Text style={styles.author}>{item.author?.displayName || 'Anonymous'}</Text>
      <Text style={styles.content}>{item.content}</Text>
      <Text style={styles.timestamp}>
        {new Date(item.timestamp).toLocaleTimeString()}
      </Text>
    </View>
  );

  if (isLoading) {
    return (
      <View style={styles.wrapper}>
        <Text style={styles.loadingText}>Loading chat...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView 
      style={styles.wrapper}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.chatContainer}>
        <FlatList
          data={messages}
          inverted
          keyExtractor={(item) => item.id}
          renderItem={renderMessage}
          style={styles.messagesList}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyChat}>
              <Text style={styles.emptyText}>No messages yet</Text>
              <Text style={styles.emptySubtext}>Start the conversation!</Text>
            </View>
          }
        />
      </View>
      
      <View style={styles.inputRow}>
        <TextInput
          value={text}
          onChangeText={setText}
          style={styles.input}
          placeholder="Say something..."
          multiline
          maxLength={500}
        />
        <Button 
          title="Send" 
          onPress={sendMessage}
          disabled={!text.trim()}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    maxHeight: 300,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#ddd'
  },
  chatContainer: {
    flex: 1,
    maxHeight: 200
  },
  messagesList: {
    paddingHorizontal: 12
  },
  messageContainer: {
    paddingVertical: 6,
    paddingHorizontal: 8,
    marginVertical: 2,
    backgroundColor: '#f8f9fa',
    borderRadius: 8
  },
  author: {
    fontSize: 12,
    fontWeight: '600',
    color: '#495057',
    marginBottom: 2
  },
  content: {
    fontSize: 14,
    color: '#212529',
    marginBottom: 2
  },
  timestamp: {
    fontSize: 10,
    color: '#6c757d',
    textAlign: 'right'
  },
  inputRow: {
    flexDirection: 'row',
    padding: 12,
    alignItems: 'flex-end',
    borderTopWidth: 1,
    borderTopColor: '#e9ecef'
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginRight: 8,
    paddingHorizontal: 8,
    paddingVertical: 6,
    maxHeight: 80,
    fontSize: 14
  },
  loadingText: {
    textAlign: 'center',
    padding: 20,
    color: '#666'
  },
  emptyChat: {
    padding: 20,
    alignItems: 'center'
  },
  emptyText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4
  },
  emptySubtext: {
    fontSize: 12,
    color: '#999'
  }
});
