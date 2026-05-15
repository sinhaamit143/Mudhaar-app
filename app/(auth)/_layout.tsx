// app/(auth)/_layout.tsx
// Auth route group — no tabs, no header
import { Stack } from 'expo-router';
import { Colors } from '@/constants/theme';

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: Colors.primary } }}>
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      <Stack.Screen
        name="forgot-password"
        options={{ presentation: 'modal', gestureEnabled: true }}
      />
    </Stack>
  );
}
