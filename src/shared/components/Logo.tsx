import React from "react";
import { styles } from "@/features/onboarding/styles/onboardingStyles.styles";
import { View, Text } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

export default function Logo(): React.JSX.Element {
  return (
    <View style={styles.logoArea}>
      <View style={styles.logo}>
        <FontAwesome5 name="user" color="#ffffff" size={18} />
      </View>
      <Text style={styles.logoText}>StitchBook</Text>
    </View>
  );
}
