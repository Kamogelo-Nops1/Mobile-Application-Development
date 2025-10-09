import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  Alert,
  ScrollView,
} from "react-native";

import { defaultFormData, FormData } from "../constants/formDefaults";
import { styles } from "../constants/styles";

import PasswordInput from "./PasswordInput";
import TermsAgreement from "../components/TermsAgreement";

export default function RegisterForm() {
  const [formData, setFormData] = useState<FormData>(defaultFormData);

  const handleInputChange = (field: keyof FormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }

    if (!formData.agreeToTerms) {
      Alert.alert("Error", "Please agree to the terms and conditions");
      return;
    }

    console.log("Registration attempt:", formData);
    Alert.alert("Success", "Registration functionality would be implemented here");
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Join safeHealth today</Text>

        {/* First + Last Name */}
        <View style={styles.row}>
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="First Name"
            value={formData.firstName}
            onChangeText={(text) => handleInputChange("firstName", text)}
          />
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="Last Name"
            value={formData.lastName}
            onChangeText={(text) => handleInputChange("lastName", text)}
          />
        </View>

        {/* Email */}
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={formData.email}
          onChangeText={(text) => handleInputChange("email", text)}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {/* Password */}
        <PasswordInput
          label="Password"
          value={formData.password}
          onChange={(val) => handleInputChange("password", val)}
        />

        {/* Confirm Password */}
        <PasswordInput
          label="Confirm Password"
          value={formData.confirmPassword}
          onChange={(val) => handleInputChange("confirmPassword", val)}
        />

        {/* Terms Agreement */}
        <TermsAgreement
          checked={formData.agreeToTerms}
          onChange={(val) => handleInputChange("agreeToTerms", val)}
        />

        {/* Submit Button */}
        <Pressable style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Create Account</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
