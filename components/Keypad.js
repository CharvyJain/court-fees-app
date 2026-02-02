import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function Keypad({ onNumberPress, onBackspace, onClear }) {
    const buttons = [
        ['1', '2', '3'],
        ['4', '5', '6'],
        ['7', '8', '9'],
        ['C', '0', '⌫'],
    ];

    const handlePress = (value) => {
        if (value === 'C') {
            onClear();
        } else if (value === '⌫') {
            onBackspace();
        } else {
            onNumberPress(value);
        }
    };

    return (
        <View style={styles.container}>
            {buttons.map((row, rowIndex) => (
                <View key={rowIndex} style={styles.row}>
                    {row.map((button) => (
                        <TouchableOpacity
                            key={button}
                            style={[
                                styles.button,
                                (button === 'C' || button === '⌫') && styles.specialButton,
                            ]}
                            onPress={() => handlePress(button)}
                            activeOpacity={0.7}
                        >
                            <Text
                                style={[
                                    styles.buttonText,
                                    (button === 'C' || button === '⌫') && styles.specialButtonText,
                                ]}
                            >
                                {button}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    button: {
        flex: 1,
        backgroundColor: '#2a2a2a',
        borderWidth: 2,
        borderColor: '#404040',
        borderRadius: 20,
        paddingVertical: 24,
        marginHorizontal: 6,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: {
        fontSize: 28,
        fontWeight: '600',
        color: '#ffffff',
    },
    specialButton: {
        backgroundColor: '#1a1a1a',
        borderColor: '#1094b9ff',
    },
    specialButtonText: {
        color: '#1094b9ff',
    },
});
