import React from "react";
import { SafeAreaView, StatusBar } from "react-native";
import RegisterForm from "../../components/RegisterForm"; 

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <StatusBar barStyle="dark-content" />
      <RegisterForm />
    </SafeAreaView>
  );
}