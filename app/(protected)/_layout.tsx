import { Redirect, Stack } from "expo-router";
import { ActivityIndicator, View } from "react-native";
import { useAuth } from "../../components/contexts/Authentication";

export default function ProtectedLayout() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator />
      </View>
    );
  }

  if (!user) {
    // not logged in → redirect to login page
    return <Redirect href="/" />;
  }

  // user is logged in → show protected pages
  return <Stack screenOptions={{ headerShown: false }} />;
}
