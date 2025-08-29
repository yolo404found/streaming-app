import React, {useState} from 'react';
import { View, TextInput, Button, StyleSheet, Text } from 'react-native';
import api from '../../api/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigation();

  const doLogin = async () => {
    try {
      const res = await api.post('/auth/login', { email, password });
      await AsyncStorage.setItem('token', res.data.token);
      nav.navigate('Home');
    } catch (error) {
      console.error('Login failed:', error);
      alert('Login failed. Please check your credentials.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <TextInput 
        value={email} 
        onChangeText={setEmail} 
        style={styles.input} 
        placeholder="email" 
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput 
        value={password} 
        onChangeText={setPassword} 
        style={styles.input} 
        placeholder="password" 
        secureTextEntry 
      />
      <Button title="Login" onPress={doLogin} />
    </View>
  );
}

const styles = StyleSheet.create({ 
  container: {flex: 1, padding: 16, justifyContent: 'center'}, 
  input: {borderWidth: 1, padding: 10, marginBottom: 10, borderRadius: 8}, 
  title: {fontSize: 24, marginBottom: 20, textAlign: 'center', fontWeight: 'bold'}
});
