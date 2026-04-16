import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { CalculadoraButton } from '../CalculadoraButton'; // Ajusta la ruta según tu proyecto

export default function CalculadoraScreen() {
  const [currentNumber, setCurrentNumber] = useState('0');
  const [previousNumber, setPreviousNumber] = useState('');
  const [operator, setOperator] = useState('');

  const handlePress = (value: string) => {
    if (value === 'C') {
      setCurrentNumber('0');
      setPreviousNumber('');
      setOperator('');
      return;
    }

    if (value === 'del') {
      setCurrentNumber(currentNumber.length > 1 ? currentNumber.slice(0, -1) : '0');
      return;
    }

    if (value === '+/-') {
      setCurrentNumber((parseFloat(currentNumber) * -1).toString());
      return;
    }

    if (['+', '-', 'x', '÷'].includes(value)) {
      setOperator(value);
      setPreviousNumber(currentNumber);
      setCurrentNumber('0');
      return;
    }

    if (value === '=') {
      let result = 0;
      const prev = parseFloat(previousNumber);
      const curr = parseFloat(currentNumber);

      switch (operator) {
        case '+': result = prev + curr; break;
        case '-': result = prev - curr; break;
        case 'x': result = prev * curr; break;
        case '÷': result = curr !== 0 ? prev / curr : 0; break;
      }
      
      setCurrentNumber(result.toString());
      setPreviousNumber('');
      setOperator('');
      return;
    }

    // Evitar múltiples puntos decimales
    if (value === '.' && currentNumber.includes('.')) return;

    setCurrentNumber(currentNumber === '0' && value !== '.' ? value : currentNumber + value);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.resultContainer}>
        {/* Muestra la operación previa en pequeño */}
        <Text style={styles.historyText}>
          {previousNumber} {operator}
        </Text>
        {/* Muestra el número actual en grande */}
        <Text style={styles.resultText} numberOfLines={1} adjustsFontSizeToFit>
          {currentNumber}
        </Text>
      </View>

      <View style={styles.buttonsContainer}>
        <View style={styles.row}>
          <CalculadoraButton label="C" theme="light" onPress={handlePress} />
          <CalculadoraButton label="+/-" theme="light" onPress={handlePress} />
          <CalculadoraButton label="del" theme="light" onPress={handlePress} />
          <CalculadoraButton label="÷" theme="accent" onPress={handlePress} />
        </View>
        <View style={styles.row}>
          <CalculadoraButton label="7" onPress={handlePress} />
          <CalculadoraButton label="8" onPress={handlePress} />
          <CalculadoraButton label="9" onPress={handlePress} />
          <CalculadoraButton label="x" theme="accent" onPress={handlePress} />
        </View>
        <View style={styles.row}>
          <CalculadoraButton label="4" onPress={handlePress} />
          <CalculadoraButton label="5" onPress={handlePress} />
          <CalculadoraButton label="6" onPress={handlePress} />
          <CalculadoraButton label="-" theme="accent" onPress={handlePress} />
        </View>
        <View style={styles.row}>
          <CalculadoraButton label="1" onPress={handlePress} />
          <CalculadoraButton label="2" onPress={handlePress} />
          <CalculadoraButton label="3" onPress={handlePress} />
          <CalculadoraButton label="+" theme="accent" onPress={handlePress} />
        </View>
        <View style={styles.row}>
          <CalculadoraButton label="0" isDouble onPress={handlePress} />
          <CalculadoraButton label="." onPress={handlePress} />
          <CalculadoraButton label="=" theme="accent" onPress={handlePress} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'flex-end',
  },
  resultContainer: {
    padding: 20,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  historyText: {
    color: '#7c7c7c',
    fontSize: 30,
    marginBottom: 10,
  },
  resultText: {
    color: '#FFFFFF',
    fontSize: 80,
    fontWeight: '300',
  },
  buttonsContainer: {
    paddingBottom: 20,
    paddingHorizontal: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
});

