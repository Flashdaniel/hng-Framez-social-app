import { StyleSheet, TextInput, View } from "react-native";

export default function Input({
  placeholder,
  input,
  setInput,
}: {
  placeholder: string;
  input?: any;
  setInput: any;
}) {
  let value: string = "";
  let key: string = "";

  if (input) {
    if (placeholder === "Enter your email") {
      value = input.email;
      key = "email";
    } else if (placeholder === "Enter your username") {
      value = input.username;
      key = "username";
    } else if (placeholder === "Enter your Location") {
      value = input.location;
      key = "location";
    } else if (placeholder === "Create password" || placeholder === "Enter your password") {
      value = input.password;
      key = "password";
    }
  }

  const isPassword =
    placeholder === "Password" ||
    placeholder === "Enter your password" ||
    placeholder === "Create password";

  return (
    <View style={styles.container}>
      <TextInput
        placeholder={placeholder}
        value={value}
        style={styles.input}
        onChangeText={(text) => setInput({ ...input, [key]: text })}
        autoFocus={placeholder == "Enter your email"}
        secureTextEntry={isPassword}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  input: {
    width: "100%",
    height: 40,
    borderWidth: 1,
    borderColor: "#146C94",
    borderRadius: 10,
    padding: 10,
  },
});
