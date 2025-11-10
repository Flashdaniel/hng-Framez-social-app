import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function CustomCheckbox() {
  const [checked, setChecked] = useState(false);

  return (
    <Pressable
      onPress={() => setChecked(!checked)}
      style={styles.checkboxContainer}
    >
      <View style={[styles.checkbox, checked && styles.checkedBox]} />
      <Text style={styles.label}>Agree with privacy policies</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    width: 22,
    height: 22,
    borderWidth: 2,
    borderColor: "#146C94",
    marginRight: 8,
  },
  checkedBox: {
    backgroundColor: "#146C94",
  },
  label: {
    fontSize: 14,
    color: "#146C94",
  },
});
