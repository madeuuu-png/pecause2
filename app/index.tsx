import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ImageBackground,
} from 'react-native';
import CustomText from '../components/CustomText';

export default function App() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSignUp = () => {
    alert(`Usuario: ${username}\nEmail: ${email}\nPassword: ${password}`);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Mitad superior - Imagen */}
      <ImageBackground
        source={require('../assets/images/Ferrari-2025.png')}
        style={styles.topHalf}
        resizeMode="cover"
      >
      </ImageBackground>

      {/* Mitad inferior - Formulario */}
      <View style={styles.bottomHalf}>
        <CustomText variant="large" dark={false}>
          Create Account
        </CustomText>

        <TextInput
          style={styles.input}
          placeholder="Username"
          placeholderTextColor="#1A1A1A"
          value={username}
          onChangeText={setUsername}
        />
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#1A1A1A"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#1A1A1A"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.button} onPress={onSignUp}>
          <CustomText variant="medium" dark={true}>
            Register
          </CustomText>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column', // cambia a columna para dividir en arriba/abajo
  },
  topHalf: {
    flex: 1,
    width: '100%',  // opcional, asegura que sea la mitad horizontal
    height: '100%', // ocupa todo el alto
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomHalf: {
    flex: 1, // mitad inferior
    backgroundColor: '#FAFAFA',
    padding: 20,
    justifyContent: 'flex-start',
  },
  input: {
    height: 48,
    borderColor: '#D50000',
    borderWidth: 2,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginVertical: 10,
    fontSize: 16,
    color: '#1A1A1A',
  },
  button: {
    backgroundColor: '#D50000',
    paddingVertical: 14,
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
});