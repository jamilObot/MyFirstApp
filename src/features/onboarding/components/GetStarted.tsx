import React from "react";
import { COLORS } from "@/shared/themes/colors";
import { styles } from "../styles/onboardingStyles.styles";
import { View, Text } from "react-native";
import CustomButton from "@/shared/components/CustomButton";
import { Link } from "expo-router";

interface GetStartedProps {
  title?: string;
  contentText?: string;
  context?: string;
}

export default function GetStarted({
  title,
  contentText,
  context,
}: GetStartedProps): React.JSX.Element {
  return (
    <View style={styles.getStartedArea}>
      <Text style={styles.getstartedTitle}>{title}</Text>
      <Text style={styles.getStartedContentText}>{contentText}</Text>
      <Text style={styles.getStartedContext}>{context}</Text>
      <View style={styles.customButtonContainer}>
        <Link href="/loginRoute">
          <CustomButton title="Continue" icon="arrow-right" iconColor="white" />
        </Link>
      </View>
    </View>
  );
}
