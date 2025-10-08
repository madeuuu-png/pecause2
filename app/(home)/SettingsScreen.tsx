import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import CustomText from '../../components/CustomText';

const SettingsScreen = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <CustomText variant="large" dark={true} style={styles.title}>
        Configuración
      </CustomText>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/')}
      >
        <CustomText variant="medium" dark={false}>
          Volver al Inicio
        </CustomText>
      </TouchableOpacity>
    </View>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8E7',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  title: {
    marginBottom: 40,
    color: '#D97706',
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#D97706',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 25,
  },
});
