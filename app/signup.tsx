import CustomCheckbox from "@/components/CustomCheckbox";
import Input from "@/components/Input";
import { Link } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function SignUp() {
  const [input, setInput] = useState({
    email: "",
    username: "",
    location: "Nigeria",
    password: "",
  });
  const [inputError, setInputError] = useState({
    email: "",
    username: "",
    password: "",
  });

  const handleSubmit = () => {
    // Initialize errors object
    const errors = {
      email: "",
      username: "",
      password: "",
    };

    // Get values from input state
    const { email, password, username } = input;

    // Validate email
    if (!email) {
      errors.email = "email is required";
    } else if (!email.includes("@")) {
      errors.email = "Enter a valid email address";
    }

    // Validate username
    if (!username) {
      errors.username = "username is required";
    } else if (username.length < 5) {
      errors.username = "username length must be at least 5";
    }

    // Validate password
    if (!password) {
      errors.password = "password is required";
    } else if (password.length < 8) {
      errors.password = "password length must be at least 8";
    }

    // Set all errors at once
    setInputError(errors);

    // If no errors, proceed with submission
    if (!errors.email && !errors.username && !errors.password) {
      // TODO: Add your signup logic here
      console.log("Form is valid, submitting:", input);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Join the Conversation.</Text>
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
          placeholder="Enter your username"
          input={input}
          setInput={setInput}
        />
        {inputError.username ? (
          <Text style={{ color: "red", marginBlockEnd: 10 }}>
            {inputError.username}
          </Text>
        ) : null}
        <Input
          placeholder="Enter your Location"
          input={input}
          setInput={setInput}
        />
        <Input placeholder="Create password" input={input} setInput={setInput} />
        {inputError.password ? (
          <Text style={{ color: "red", marginBlockEnd: 10 }}>
            {inputError.password}
          </Text>
        ) : null}
      </View>
      <View style={styles.checkboxContainer}>
        <CustomCheckbox />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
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
    gap: 9,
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
