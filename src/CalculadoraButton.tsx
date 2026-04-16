import React from 'react';
import { Dimensions, Text, TouchableOpacity, StyleSheet } from 'react-native';
//Utilizar la liberpia haptics para generar una vibracion al presionar el boton
import * as Haptics from 'expo-haptics';

const screen = Dimensions.get('window');
const buttonWidth = screen.width / 4;

interface CalculadoraButtonProps {
    label: string
    theme?: "dark" | "light" | "accent"
    isDouble?: boolean
    onPress: (label:string) => void
}

export const CalculadoraButton= ({label, theme="dark", isDouble =false, onPress}:CalculadoraButtonProps)=> {
    // Implemenntación de Haptics al presionar el botón
    const handlePress = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        onPress(label);
    }


const buttonStyles : any[] = [styles.button];
const textStyles: any[] = [styles.text];


if (isDouble) buttonStyles.push(styles.buttonDouble); 

if (theme==="light") {
    buttonStyles.push(styles.buttonLight);
    textStyles.push(styles.textLight);
} else if (theme === "accent") {
    buttonStyles.push(styles.buttonAccent);
}

return (
    <TouchableOpacity onPress={handlePress} style={buttonStyles}>
        <Text style={textStyles}>{label}</Text>
    </TouchableOpacity>
);
};

const styles = StyleSheet.create({
    button:{
        backgroundColor: "#333333",
        flex:1,
        height: Math.floor(buttonWidth - 10),
        alignItems: "center",
        justifyContent: "center",
        borderRadius: Math.floor(buttonWidth),
        margin: 5
    },
    buttonDouble: {
        flex: 2,
        alignItems: "flex-start",
        paddingLeft: 40,
    },
    buttonLight: {
        backgroundColor: "#a6a6a6",
    },
    buttonAccent: {
        backgroundColor: "#ff9500",
    },
    text: {
        color: "#fff",
        fontSize: 30,
    },
    textLight: {
        color: "#000",
    },
})