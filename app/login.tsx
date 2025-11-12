import { useAuth } from "@/components/contexts/Authentication";
import Input from "@/components/Input";
import { supabase } from "@/supabase";
import { Link, Redirect, router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Toast from "react-native-toast-message";

export interface FormInput {
  email: string;
  password: string;
}

export default function Login() {
  const { user, loading } = useAuth();
  const [input, setInput] = useState<FormInput>({ email: "", password: "" });
  const [inputError, setInputError] = useState({
    email: "",
    password: "",
  });

  // Show loading state while checking authentication
  if (loading) {
    return null; // or a loading spinner
  }

  // Redirect authenticated users to protected pages
  if (user) {
    return <Redirect href="/userprofile" />;
  }

  const handleSubmit = async () => {
    // Initialize errors object
    const errors = {
      email: "",
      password: "",
    };

    // Get values from input state
    const { email, password } = input;

    // Validate email
    if (!email) {
      errors.email = "email is required";
    } else if (!email.includes("@")) {
      errors.email = "Enter a valid email address";
    }

    // Validate password
    if (!password) {
      errors.password = "password is required";
    }

    // Set all errors at once
    setInputError(errors);

    // If no errors, proceed with submission
    if (!errors.email && !errors.password) {
      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
          Toast.show({
            type: "error",
            text1: "Login failed",
            text2: error.message || "Invalid email or password",
          });
        } else if (data?.session) {
          // Give the auth state change listener a moment to update
          await new Promise((resolve) => setTimeout(resolve, 100));

          Toast.show({
            type: "success",
            text1: "Login successful!",
            text2: "Welcome back!",
          });

          router.replace("/userprofile");
        }
      } catch (error) {
        console.error("Login error:", error);
        Toast.show({
          type: "error",
          text1: "Login failed",
          text2: "An error occurred while logging in",
        });
      }
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome back! Your People Are Waiting</Text>
      <View style={styles.inputContainer}>
        <Input
          placeholder="Enter your email"
          input={input}
          setInput={setInput}
        />
        {inputError.email ? (
          <Text style={{ color: "red", marginBlockEnd: 10 }}>
            {inputError.email}
          </Text>
        ) : null}
        <Input
          placeholder="Enter your password"
          input={input}
          setInput={setInput}
        />
        {inputError.password ? (
          <Text style={{ color: "red", marginBlockEnd: 10 }}>
            {inputError.password}
          </Text>
        ) : null}
        <Text>
          <Link href="/forgotpassword" style={styles.forgotPassword}>
            Forgot Password?
          </Link>
        </Text>
      </View>
      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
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
    gap: 9,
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
