import { View, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

const SettingsScreen = () => {
  return (
    <View style={styles.container}>
      <Link href="/HomeScreen" style={styles.link}>
        Volver a Home
      </Link>

      <Link href="/" style={styles.link}>
        Volver al Inicio
      </Link>
    </View>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8E7',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  link: {
    fontSize: 18,
    color: '#D97706',
    textDecorationLine: 'underline',
  },
});
