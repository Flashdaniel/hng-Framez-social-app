import { useAuth } from "@/components/contexts/Authentication";
import { Link, Redirect } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const { user, loading } = useAuth();

  // Show loading state while checking authentication
  if (loading) {
    return null; // or a loading spinner
  }

  // Redirect authenticated users to protected pages
  if (user) {
    return <Redirect href="/userprofile" />;
  }
  
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Framez</Text>
      <Text style={styles.paragraph}>
        "Connect the World, One Message at a Time."
      </Text>
      <Image
        source={require("../assets/images/hero.png")}
        style={styles.image}
      />
      <Text style={styles.paragraph_2}>
        Let’s go chat with your friend. First{" "}
        <Link href="/login" style={styles.link}>
          Login
        </Link>{" "}
        or{" "}
        <Link href="/signup" style={styles.link}>
          Sign up
        </Link>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  title: {
    fontSize: 64,
    fontWeight: "bold",
    color: "#4B527E",
    textAlign: "center",
    marginTop: 50,
  },
  paragraph: {
    fontSize: 11,
    color: "#146C94",
    textAlign: "center",
    fontWeight: "bold",
  },
  image: {
    width: "100%",
    alignSelf: "center",
    marginTop: 60,
    marginBottom: 80,
  },
  paragraph_2: {
    fontSize: 14,
    color: "#146C94",
    textAlign: "center",
  },
  link: {
    fontWeight: "bold",
  },
});
