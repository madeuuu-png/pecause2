import React, { useState, useEffect } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ImageBackground,
} from 'react-native';
import { useRouter } from 'expo-router';
import CustomText from '../components/CustomText';

export default function App() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [action, setAction] = useState<'register' | 'login' | null>(null);
  const [alertShown, setAlertShown] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (action && !alertShown) {
      switch (action) {
        case 'register':
          if (!username || !email || !password) {
            alert('⚠️ Por favor completa todos los campos para registrarte.');
          } else {
            alert(`✅ Registrando...\nUsuario: ${username}\nEmail: ${email}`);
            router.push('/HomeScreen');  // Navega a Home después de registro exitoso
          }
          break;

        case 'login':
          if (!email || !password) {
            alert('⚠️ Por favor ingresa tu email y contraseña para iniciar sesión.');
          } else {
            alert(`🔓 Logeado como: ${email}`);
            router.push('/HomeScreen');  // Navega a Home después de login exitoso
          }
          break;
      }

      setAlertShown(true);
      setAction(null);
    }
  }, [action]);

  useEffect(() => {
    setAlertShown(false);
  }, [username, email, password]);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ImageBackground
        source={require('../assets/images/Ferrari-2025.png')}
        style={styles.topHalf}
        resizeMode="cover"
      >
        <View style={styles.overlay}>
          <CustomText variant="large" dark={false}>
            Welcome
          </CustomText>
        </View>
      </ImageBackground>

      <View style={styles.bottomHalf}>
        <CustomText variant="large" dark={true}>
          Create Account or Login
        </CustomText>

        <TextInput
          style={styles.input}
          placeholder="Username (solo registro)"
          placeholderTextColor="#808080"
          value={username}
          onChangeText={setUsername}
        />
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#808080"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#808080"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.registerButton}
            onPress={() => setAction('register')}
          >
            <CustomText variant="medium" dark={false}>
              Register
            </CustomText>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => setAction('login')}
          >
            <CustomText variant="medium" dark={false}>
              Login
            </CustomText>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
  },
  topHalf: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomHalf: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    padding: 25,
    justifyContent: 'center',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
  input: {
    height: 50,
    borderColor: '#D50000',
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 15,
    marginVertical: 8,
    fontSize: 16,
    color: '#1A1A1A',
    backgroundColor: '#FFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 25,
  },
  registerButton: {
    backgroundColor: '#D50000',
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 30,
    alignItems: 'center',
  },
  loginButton: {
    backgroundColor: '#0F626F',
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 30,
    alignItems: 'center',
  },
});
