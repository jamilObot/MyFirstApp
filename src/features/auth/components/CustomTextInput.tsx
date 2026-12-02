import React from "react";
import { TextInput, TouchableOpacity, View } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { styles } from "../styles/customText.styles";

interface CustomTextInputProps{
    hintText?: string
    iconName? : string
    iconColor?: string
    secureTextEntry?: boolean
    onToggleSecureTextEntry?: () => void
    value?: string
    onChangeText?: (value: string) => void
}

export default function CustomTextInput({
    hintText,
    iconName,
    iconColor,
    secureTextEntry,
    onToggleSecureTextEntry,
    value,
    onChangeText,
} :CustomTextInputProps): React.JSX.Element{
    return(
        <View style={styles.customTextIn}>
            <FontAwesome5 name={iconName} color={iconColor} size={16}/>
            <TextInput
                placeholder={hintText}
                placeholderTextColor="grey"
                secureTextEntry={secureTextEntry}
                value={value}
                onChangeText={onChangeText}
                style={styles.textInput}
            />
            {onToggleSecureTextEntry ? (
                <TouchableOpacity
                    accessibilityRole="button"
                    accessibilityLabel={secureTextEntry ? "Show password" : "Hide password"}
                    onPress={onToggleSecureTextEntry}
                    hitSlop={8}
                >
                    <FontAwesome5
                        name={secureTextEntry ? "eye" : "eye-slash"}
                        color="grey"
                        size={16}
                    />
                </TouchableOpacity>
            ) : null}
        </View>
    )
}