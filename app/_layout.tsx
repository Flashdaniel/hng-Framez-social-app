import { AuthProvider } from "@/components/contexts/Authentication";
import { Stack } from "expo-router";
import Toast from "react-native-toast-message";

export default function RootLayout() {
  return (
    <AuthProvider>
      <Stack />
      <Toast />
    </AuthProvider>
  );
}
