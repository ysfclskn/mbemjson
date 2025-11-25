import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { COLORS } from '../constants/theme';

export default function Layout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: COLORS.background,
          },
          headerTintColor: COLORS.primary,
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          contentStyle: {
            backgroundColor: COLORS.background,
          },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            headerShown: false,
            title: 'Ana Sayfa'
          }}
        />
        <Stack.Screen
          name="alphabet/index"
          options={{
            title: 'Ramazan Alfabesi',
            headerBackTitle: 'Geri',
            headerBackVisible: true,
          }}
        />
        <Stack.Screen
          name="alphabet/[letter]"
          options={{
            title: 'Harf Detayı',
            headerBackTitle: 'Liste'
          }}
        />
        <Stack.Screen
          name="badges/index"
          options={{
            title: 'Rozetlerim',
            headerBackTitle: 'Ana Sayfa'
          }}
        />
        <Stack.Screen
          name="activities/index"
          options={{
            title: 'Ramazan Etkinlikleri',
            headerBackTitle: 'Ana Sayfa'
          }}
        />
        <Stack.Screen
          name="activities/[id]"
          options={{
            title: 'Etkinlik Detayı',
            headerBackTitle: 'Etkinlikler'
          }}
        />
      </Stack>
    </>
  );
}
