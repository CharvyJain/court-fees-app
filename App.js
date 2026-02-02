import React, { useState, useEffect } from 'react';
import { StyleSheet, View, SafeAreaView, StatusBar } from 'react-native';
import Header from './components/Header';
import InputField from './components/InputField';
import OutputField from './components/OutputField';
import Keypad from './components/Keypad';
import { calculateCourtFees } from './utils/calculator';

export default function App() {
    const [inputValue, setInputValue] = useState('');
    const [outputValue, setOutputValue] = useState('');

    // Update output whenever input changes
    useEffect(() => {
        const result = calculateCourtFees(inputValue);
        setOutputValue(result);
    }, [inputValue]);

    const handleNumberPress = (number) => {
        setInputValue((prev) => prev + number);
    };

    const handleBackspace = () => {
        setInputValue((prev) => prev.slice(0, -1));
    };

    const handleClear = () => {
        setInputValue('');
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#0a0a0a" />
            <View style={styles.gradient}>
                <Header />

                <View style={styles.content}>
                    <InputField value={inputValue} />
                    <OutputField value={outputValue} />
                    <Keypad
                        onNumberPress={handleNumberPress}
                        onBackspace={handleBackspace}
                        onClear={handleClear}
                    />
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0a0a0a',
    },
    gradient: {
        flex: 1,
        backgroundColor: '#0a0a0a',
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
});
