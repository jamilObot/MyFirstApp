import React from "react";
import { FontAwesome5 } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { COLORS } from "../themes/colors";
import { styles } from "../styles/customButtonStyle.styles";


type IconName = React.ComponentProps<typeof FontAwesome5>["name"];

interface CustomButtonProps {
  title: string;
  color?: string;
  icon?: IconName;
  iconColor?: string;
  onPress?: () => void;
}

export default function CustomButton({
  title,
  color = COLORS.oxblood,
  icon,
  iconColor = "#FFFFFF",
  onPress,
}: CustomButtonProps): React.JSX.Element {
  return (
    <TouchableOpacity
      style={[styles.customButtonStyle, { backgroundColor: color }]}
      activeOpacity={0.8}
      accessibilityRole="button"
      onPress={onPress}
    >
      <View style={styles.customView}>
        <Text style={styles.customButtonText}>{title}</Text>

        {icon ? <FontAwesome5 name={icon} color={iconColor} size={18} /> : null}
      </View>
    </TouchableOpacity>
  );
}
