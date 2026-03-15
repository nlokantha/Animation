import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="basicAnimation" />
      <Stack.Screen name="interpolation" />
      <Stack.Screen name="gestureAnimation" />
      <Stack.Screen name="combinedAnimation" />
    </Stack>
  );
}
