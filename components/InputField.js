import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function InputField({ value }) {
    const displayValue = value ? `₹${value}` : '₹0';

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Amount</Text>
            <View style={styles.field}>
                <Text style={styles.value}>{displayValue}</Text>
            </View>
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    label: {
        fontSize: 12,
        fontWeight: '600',
        color: '#a0a0a0',
        letterSpacing: 1.5,
        marginBottom: 8,
    },
    field: {
        backgroundColor: '#1a1a1a',
        borderWidth: 2,
        borderColor: '#404040',
        borderRadius: 12,
        padding: 20,
        minHeight: 80,
        justifyContent: 'center',
    },
    value: {
        fontSize: 36,
        fontWeight: '700',
        color: '#ffffff',
        textAlign: 'right',
    },
});
