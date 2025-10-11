import { Stack } from 'expo-router';

export default function HomeLayout() {
  return (
    <Stack screenOptions={{ headerShown: true }}>
      <Stack.Screen name="HomeScreen" options={{ title: 'Inicio' }} />
      <Stack.Screen name="SearchScreen" options={{ title: 'Buscar' }} />
      <Stack.Screen name="ProfileScreen" options={{ title: 'Perfil' }} />
      <Stack.Screen name="SettingsScreen" options={{ title: 'Configuración' }} />
    </Stack>
  );
}

