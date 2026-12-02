import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "../styles/social.styles";

export default function SocialButton(){
    return(
        <TouchableOpacity style={styles.socialButton}>
            <View style={styles.googleArea}>
                <Ionicons name="logo-google" size={16} color="red"/>
            <Text style={styles.googleText}>Continue with Google</Text>

            </View>
        </TouchableOpacity>
    )
}