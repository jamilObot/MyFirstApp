import React from "react";
import { View, Text, StatusBar } from "react-native";
import { styles } from "../styles/staticBar.styles";

interface StaticBarProps {
  title?: string;
  contentText?: string;
  titleColor?: string;
  contentTextColor?: string;
  profileContent?: React.ReactNode;
  profileTextColor?: string;
  showOnlineDot?: boolean;
}

export default function StaticBar({
  title,
  contentText,
  titleColor,
  contentTextColor,
  profileContent,
  profileTextColor,
  showOnlineDot = false,
}: StaticBarProps): React.JSX.Element {
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <View style={styles.container}>
        <View>
          <Text
            style={[styles.title, titleColor ? { color: titleColor } : null]}
          >
            {title}
          </Text>
          <Text
            style={[
              styles.contentText,
              contentTextColor ? { color: contentTextColor } : null,
            ]}
          >
            {contentText}
          </Text>
        </View>

        {profileContent !== undefined && profileContent !== null && (
          <View style={styles.iconCircle}>
            {typeof profileContent === "string" ||
            typeof profileContent === "number" ? (
              <Text
                style={[
                  styles.nameInitial,
                  profileTextColor ? { color: profileTextColor } : null,
                ]}
              >
                {profileContent}
              </Text>
            ) : (
              profileContent
            )}
            {showOnlineDot && <View style={styles.onlineDot} />}
          </View>
        )}
      </View>
    </>
  );
}
