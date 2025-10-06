import { Stack } from "expo-router";
export default function RootLayout() {
    return (
        <Stack screenOptions={{ headerShown: true }}    >
            <Stack.Screen name="index" options={{ headerShown: true }} />
            <Stack.Screen name="tela2" options={{ headerShown: true }} />
            <Stack.Screen name="tela3" options={{ headerShown: true }} />
        </Stack>
    );
}