import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import CustomText from '../../components/CustomText';

const HomeScreen = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <CustomText variant="large" dark={true} style={styles.title}>
        ¡Bienvenid@ a Home!
      </CustomText>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('./SettingsScreen')}
      >
        <CustomText variant="medium" dark={false}>
          Ir a Configuración
        </CustomText>
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E6F7F9',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  title: {
    marginBottom: 40,
    color: '#0F626F',
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#0F626F',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 25,
  },
});
