import { View, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <Link href="./SettingsScreen" style={styles.link}>
        Ir a Configuración
      </Link>

      <Link href="/" style={styles.link}>
        Volver al Inicio
      </Link>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  link: {
    fontSize: 18,
    color: '#0F626F',
    textDecorationLine: 'underline',
  },
});
