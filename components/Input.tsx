import { FormInput } from "@/app/login";
import { StyleSheet, TextInput, View } from "react-native";

export default function Input({ placeholder, input, setInput }: { placeholder: string, input?: FormInput, setInput: any }) {
    let value: string = "";

   if (input) {
    if (placeholder == "Enter your email") {
        value = input.email;
    } else {
        value = input.password;
    }
   }


  return (
    <View style={styles.container}>
      <TextInput placeholder={placeholder} value={value} style={styles.input} onChange={setInput} autoFocus={ placeholder == 'Enter your email'} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  input: {
    width: '100%',
    height: 40,
    borderWidth: 1,
    borderColor: '#146C94',
    borderRadius: 10,
    padding: 10,
  },
});