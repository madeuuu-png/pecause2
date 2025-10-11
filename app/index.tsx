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
import { LinearGradient } from 'expo-linear-gradient';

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
        <LinearGradient
          colors={['rgba(0,0,0,0.7)', 'rgba(0,0,0,0.85)']}
          style={styles.overlay}
        >
          <View style={styles.logoContainer}>
            <CustomText variant="large" dark={false} style={styles.welcomeText}>
              Welcome
            </CustomText>
            <View style={styles.accentLine} />
            <CustomText style={styles.subtitle}>
              Inicia tu experiencia
            </CustomText>
          </View>
        </LinearGradient>
      </ImageBackground>

      <View style={styles.bottomHalf}>
        <View style={styles.formHeader}>
          <CustomText variant="large" dark={true} style={styles.formTitle}>
            Accede a tu cuenta
          </CustomText>
          <CustomText style={styles.formSubtitle}>
            Regístrate o inicia sesión para continuar
          </CustomText>
        </View>

        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <CustomText style={styles.inputLabel}>👤 Usuario</CustomText>
            <TextInput
              style={styles.input}
              placeholder="Ingresa tu username"
              placeholderTextColor="#999"
              value={username}
              onChangeText={setUsername}
            />
          </View>

          <View style={styles.inputWrapper}>
            <CustomText style={styles.inputLabel}>✉️ Email</CustomText>
            <TextInput
              style={styles.input}
              placeholder="ejemplo@correo.com"
              placeholderTextColor="#999"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.inputWrapper}>
            <CustomText style={styles.inputLabel}>🔒 Contraseña</CustomText>
            <TextInput
              style={styles.input}
              placeholder="Ingresa tu contraseña"
              placeholderTextColor="#999"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.registerButton}
            onPress={() => setAction('register')}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#e10600', '#b30000']}
              style={styles.buttonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <CustomText variant="medium" dark={false} style={styles.buttonText}>
                Registrarse
              </CustomText>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => setAction('login')}
            activeOpacity={0.8}
          >
            <View style={styles.loginButtonInner}>
              <CustomText variant="medium" style={styles.loginButtonText}>
                Iniciar Sesión
              </CustomText>
            </View>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.forgotPassword}>
          <CustomText style={styles.forgotPasswordText}>
            ¿Olvidaste tu contraseña?
          </CustomText>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#000',
  },
  topHalf: {
    flex: 0.9,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 2,
    textShadowColor: 'rgba(225, 6, 0, 0.8)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 10,
  },
  accentLine: {
    width: 80,
    height: 4,
    backgroundColor: '#e10600',
    marginVertical: 12,
    borderRadius: 2,
  },
  subtitle: {
    fontSize: 16,
    color: '#e5e5e5',
    letterSpacing: 1,
  },
  bottomHalf: {
    flex: 1.1,
    backgroundColor: '#ffffff',
    padding: 25,
    justifyContent: 'flex-start',
    paddingTop: 25,
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
    marginTop: -20,
  },
  formHeader: {
    marginBottom: 20,
  },
  formTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 6,
  },
  formSubtitle: {
    fontSize: 13,
    color: '#666',
  },
  inputContainer: {
    marginBottom: 8,
  },
  inputWrapper: {
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 13,
    color: '#444',
    marginBottom: 6,
    marginLeft: 4,
    fontWeight: '600',
  },
  input: {
    height: 48,
    borderColor: '#e0e0e0',
    borderWidth: 2,
    borderRadius: 14,
    paddingHorizontal: 18,
    fontSize: 15,
    color: '#1a1a1a',
    backgroundColor: '#f8f8f8',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  buttonContainer: {
    marginTop: 15,
    gap: 10,
  },
  registerButton: {
    borderRadius: 14,
    overflow: 'hidden',
    shadowColor: '#e10600',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  buttonGradient: {
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 17,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  loginButton: {
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#e10600',
    backgroundColor: 'transparent',
  },
  loginButtonInner: {
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginButtonText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#e10600',
    letterSpacing: 0.5,
  },
  forgotPassword: {
    marginTop: 15,
    alignItems: 'center',
  },
  forgotPasswordText: {
    fontSize: 14,
    color: '#666',
    textDecorationLine: 'underline',
  },
});