import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function OutputField({ value }) {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>Court Fees</Text>
            <View style={styles.field}>
                <Text style={styles.value}>
                    {value ? `₹ ${value}` : ''}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 24,
    },
    label: {
        fontSize: 12,
        fontWeight: '600',
        color: '#a0a0a0',
        letterSpacing: 1.5,
        marginBottom: 8,
    },
    field: {
        backgroundColor: '#181818ff',
        borderWidth: 2,
        borderColor: '#1094b9ff',
        borderRadius: 12,
        padding: 20,
        minHeight: 80,
        justifyContent: 'center',
    },
    value: {
        fontSize: 36,
        fontWeight: '700',
        color: '#1094b9ff',
        textAlign: 'right',
    },
});
