
import { DarkTheme, Stack, ThemeProvider } from "expo-router";
export default function RootLayout() {
  return (
    <ThemeProvider value={DarkTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="pokemon" options={{ title: "Pokémon" }} />
      </Stack>
    </ThemeProvider>
  );
}
