import { useAuth } from "@/components/contexts/Authentication";
import Input from "@/components/Input";
import { Link, Redirect } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export interface FormInput {
  email: string;
}

export default function ForgotPassword() {
  const { user, loading } = useAuth();
  const [input, setInput] = useState<FormInput>({ email: "" });
  const [inputError, setInputError] = useState({
    email: "",
  });

  // Show loading state while checking authentication
  if (loading) {
    return null; // or a loading spinner
  }

  // Redirect authenticated users to protected pages
  if (user) {
    return <Redirect href="/userprofile" />;
  }

  const handleSubmit = () => {
    // Initialize errors object
    const errors = {
      email: "",
    };

    // Get values from input state
    const { email } = input;

    // Validate email
    if (!email) {
      errors.email = "email is required";
    } else if (!email.includes("@")) {
      errors.email = "Enter a valid email address";
    }

    // Set all errors at once
    setInputError(errors);

    // If no errors, proceed with submission
    if (!errors.email) {
      // TODO: Add your forgot password logic here
      console.log("Form is valid, submitting:", input);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Forgot Password?</Text>
      <Text style={styles.description}>
        Don't worry! Enter your email address and we'll send you a link to reset
        your password.
      </Text>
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
      </View>
      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Send Reset Link</Text>
      </TouchableOpacity>

      <Text style={styles.loginText}>
        Remember your password?{" "}
        <Link href="/login" style={styles.loginLink}>
          Login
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
    marginBlockEnd: 10,
  },
  description: {
    fontSize: 14,
    color: "#146C94",
    alignSelf: "flex-start",
    marginBlockEnd: 30,
    lineHeight: 20,
  },
  inputContainer: {
    width: "100%",
    marginTop: 10,
    gap: 9,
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
  loginText: {
    color: "#146C94",
    marginTop: 20,
  },
  loginLink: {
    fontWeight: "bold",
  },
});
