import React from "react";
import { styles } from "../styles/onboardingStyles.styles";
import { Text, View, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { FontAwesome5 } from "@expo/vector-icons";
import { Image } from "expo-image";
import GetStarted from "../components/GetStarted";
import Logo from "@/shared/components/Logo";

export default function OnboardingScreen(): React.JSX.Element {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollView}
        showsHorizontalScrollIndicator={false}
      >
        {/* the logo session*/}

        <View style={styles.logoSession}>
          <Logo/>

          <TouchableOpacity>
            <Text style={styles.opaText}>Skip</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bigCircleArea}>
          <Image
            source={require("@/assets/images/stitchBookSow.svg")}
            style={styles.onboardingImage}
            contentFit="contain"
          />
        </View>

        {/* get started Area 8*/}

        <View style={styles.getControl}>
          <GetStarted
            title="YOUR DIGITAL ATELIER"
            contentText={`Every Measurement.\nPerfectly kept.`}
            context={`keep client Profile, measurement, and fitting \nnotes beautifull organized.`}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
