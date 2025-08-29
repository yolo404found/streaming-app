import React, {useEffect, useState} from 'react';
import { View, Text, FlatList, Button, StyleSheet, TouchableOpacity, RefreshControl } from 'react-native';
import api from '../api/api';
import { useNavigation } from '@react-navigation/native';

interface Stream {
  id: string;
  title: string;
  channelName: string;
  owner: {
    displayName: string;
  };
}

export default function HomeScreen(){
  const [streams, setStreams] = useState<Stream[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const nav = useNavigation();

  const fetchStreams = async () => {
    try {
      const res = await api.get('/streams?status=live');
      setStreams(res.data);
    } catch (error) {
      console.error('Failed to fetch streams:', error);
    }
  };

  useEffect(() => {
    fetchStreams();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchStreams();
    setRefreshing(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Live Streams</Text>
        <Button title="Go Live" onPress={() => nav.navigate('GoLive')} />
      </View>
      
      <FlatList
        data={streams}
        keyExtractor={(item) => item.id}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        renderItem={({item}) => (
          <TouchableOpacity 
            onPress={() => nav.navigate('Watch', { 
              streamId: item.id, 
              channelName: item.channelName 
            })}
          >
            <View style={styles.item}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.meta}>{item.owner?.displayName}</Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No live streams available</Text>
            <Text style={styles.emptySubtext}>Be the first to go live!</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({ 
  container: {flex: 1, padding: 12, backgroundColor: '#f5f5f5'}, 
  header: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, paddingHorizontal: 12},
  headerTitle: {fontSize: 24, fontWeight: 'bold'},
  item: {padding: 16, backgroundColor: '#fff', marginBottom: 8, borderRadius: 8, elevation: 2}, 
  title: {fontSize: 18, fontWeight: '600', marginBottom: 4}, 
  meta: {color: '#666', fontSize: 14},
  emptyState: {flex: 1, justifyContent: 'center', alignItems: 'center', paddingVertical: 40},
  emptyText: {fontSize: 18, color: '#666', marginBottom: 8},
  emptySubtext: {fontSize: 14, color: '#999'}
});
