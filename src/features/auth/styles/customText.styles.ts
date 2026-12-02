import { Colors } from "@/constants/theme";
import { StyleSheet } from "react-native";

const textInputStyle = {
    flex: 1,
    borderWidth: 0,
    outlineStyle: "none"
} as const;

export const styles = StyleSheet.create({
    customTextIn:{
        flexDirection: "row",
        gap: 10,
        alignItems: "center",
        height: 70,
        width: "100%",
        borderColor: "grey",
        borderWidth: 1,
        padding: 10,
        borderRadius: 15
    },
    textInput: textInputStyle
})