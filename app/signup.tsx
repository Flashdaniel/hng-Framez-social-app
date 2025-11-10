import CustomCheckbox from "@/components/CustomCheckbox";
import Input from "@/components/Input";
import { Link } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function SignUp() {
  const [input, setInput] = useState({
    email: "",
    username: "",
    location: "",
    password: "",
  });
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Join the Conversation.</Text>
      <View style={styles.inputContainer}>
        <Input
          placeholder="Enter your email"
          input={input}
          setInput={setInput}
        />
        <Input
          placeholder="Enter your username"
          input={input}
          setInput={setInput}
        />
        <Input
          placeholder="Enter your Location"
          input={input}
          setInput={setInput}
        />
        <Input placeholder="Password" input={input} setInput={setInput} />
      </View>
      <View style={styles.checkboxContainer}>
        <CustomCheckbox />
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

      <Text style={styles.signInText}>
        Already have an account?{" "}
        <Link href="/login" style={styles.signInLink}>
          Sign In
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
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#146C94",
    alignSelf: "flex-start",
    marginBlockEnd: 30,
  },
  inputContainer: {
    width: "100%",
    marginTop: 10,
    gap: 18,
  },
  checkboxContainer: {
    alignSelf: "flex-start",
  },
  button: {
    backgroundColor: "#146C94",
    alignSelf: "stretch",
    borderRadius: 8,
    marginTop: 30,
  },
  buttonText: {
    color: "#fff",
    padding: 10,
    fontWeight: "bold",
    textAlign: "center",
  },
  signInText: {
    color: "#146C94",
    marginTop: 20,
  },
  signInLink: {
    fontWeight: "bold",
  },
});
