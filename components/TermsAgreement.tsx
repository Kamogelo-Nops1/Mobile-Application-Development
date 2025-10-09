import React from "react";
import { View, Text, Pressable, Switch, Alert } from "react-native";
import { styles } from "../constants/styles";

interface TermsAgreementProps {
  checked: boolean;
  onChange: (val: boolean) => void;
}

export default function TermsAgreement({ checked, onChange }: TermsAgreementProps) {
  const handleTermsPress = () => Alert.alert("Terms of Service", "Display Terms of Service here.");
  const handlePrivacyPress = () => Alert.alert("Privacy Policy", "Display Privacy Policy here.");

  return (
    <View style={styles.checkboxRow}>
      <Switch value={checked} onValueChange={onChange} />
      <Text style={{ marginLeft: 8 }}>
        I agree to the{" "}
        <Pressable onPress={handleTermsPress}>
          <Text style={styles.link}>Terms of Service</Text>
        </Pressable>{" "}
        and{" "}
        <Pressable onPress={handlePrivacyPress}>
          <Text style={styles.link}>Privacy Policy</Text>
        </Pressable>
      </Text>
    </View>
  );
}
