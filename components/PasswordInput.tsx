import React, { useState } from "react";
import { View, TextInput, Text, Pressable } from "react-native";

import { styles } from "../constants/styles";

interface PasswordInputProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
}

export default function PasswordInput({ label, value, onChange }: PasswordInputProps) {
  const [show, setShow] = useState(false);

  return (
    <View style={{ marginBottom: 12 }}>
      <Text style={{ marginBottom: 4, fontWeight: "500" }}>{label}</Text>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <TextInput
          style={[styles.input, { flex: 1 }]}
          secureTextEntry={!show}
          placeholder={label}
          value={value}
          onChangeText={onChange}
        />
        <Pressable onPress={() => setShow(!show)} style={{ marginLeft: -40 }}>
          <Text style={{ fontSize: 18, color: "#666" }}>
            {show ? "🙈" : "👁️"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
