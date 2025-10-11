import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import CustomText from '../../components/CustomText';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <CustomText style={styles.title}>¡Hola! Bienvenido a tu app</CustomText>

      <TouchableOpacity style={styles.button} onPress={() => router.push('/SearchScreen')}>
        <CustomText style={styles.buttonText}>Ir a Buscar</CustomText>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push('/')}>
        <CustomText style={styles.buttonText}>Ir a Perfil</CustomText>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push('/SettingsScreen')}>
        <CustomText style={styles.buttonText}>Ir a Configuración</CustomText>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 24, marginBottom: 40 },
  button: { backgroundColor: '#2196F3', padding: 15, borderRadius: 10, marginVertical: 10, width: '80%', alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16 },
});
