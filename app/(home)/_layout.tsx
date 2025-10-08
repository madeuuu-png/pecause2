import { Stack } from 'expo-router';

export default function HomeLayout() {
  return (
    <Stack>
      <Stack.Screen name="HomeScreen" options={{ title: 'Home' }} />
      <Stack.Screen name="SettingsScreen" options={{ title: 'Configuración' }} />
    </Stack>
  );
}

