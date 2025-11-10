import Input from "@/components/Input";
import { Link } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export interface FormInput {
  email: string;
  password: string;
}

export default function Login() {
  const [input, setInput] = useState<FormInput>({ email: "", password: "" });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome back! Your People Are Waiting</Text>
      <View style={styles.inputContainer}>
        <Input
          placeholder="Enter your email"
          input={input}
          setInput={setInput}
        />
        <Input
          placeholder="Enter your password"
          input={input}
          setInput={setInput}
        />
        <Text>
          <Link href="/forgotpassword" style={styles.forgotPassword}>
            Forgot Password?
          </Link>
        </Text>
      </View>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <Text style={styles.signupText}>
        You don't have an account?{" "}
        <Link href="/signup" style={styles.signupLink}>
          Sign Up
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
    gap: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#146C94",
    alignSelf: "flex-start",
  },
  inputContainer: {
    width: "100%",
    marginTop: 10,
    gap: 18,
  },
  forgotPassword: {
    fontSize: 14,
    color: "#146C94",
    textAlign: "right",
  },
  button: {
    backgroundColor: "#146C94",
    alignSelf: "stretch",
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    padding: 10,
    fontWeight: "bold",
    textAlign: "center",
  },
  signupText: {
    color: "#146C94",
  },
  signupLink: {
    fontWeight: "bold",
  },
});
