import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="businessinfo" />
      <Stack.Screen name="uploaddocuments" />
      <Stack.Screen name="underreview" />

    </Stack>
  );
}