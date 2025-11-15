import React, { useState } from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Index() {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');

  const handlePress = (value: string) => {
    if (value === 'C') {
      setExpression('');
      setResult('');
      return;
    }
    if (value === '=') {
      try {
        const evalResult = eval(expression);
        setResult(evalResult.toString());
      } catch (e) {
        setResult('Error');
      }
      return;
    }
    setExpression(prev => prev + value);
  };

  const buttons = [
    ['C', '√', '^', '/'],
    ['7', '8', '9', '*'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '.', '=', '%'],
  ];

  const handleAdvanced = (op: string) => {
    if (op === '√') {
      setExpression(prev => `Math.sqrt(${prev})`);
    } else if (op === '^') {
      setExpression(prev => prev + '**');
    } else if (op === '%') {
      try {
        const evalResult = eval(expression) / 100;
        setResult(evalResult.toString());
      } catch {
        setResult('Error');
      }
    }
  };

  const handleButton = (btn: string) => {
    if (['√', '^', '%'].includes(btn)) handleAdvanced(btn);
    else handlePress(btn);
  };

  return (
    <View style={styles.container}>
      <View style={styles.display}>
        <Text style={styles.expression}>{expression}</Text>
        <Text style={styles.result}>{result}</Text>
      </View>

      {buttons.map((row, i) => (
        <View key={i} style={styles.row}>
          {row.map(btn => (
            <TouchableOpacity
              key={btn}
              style={[styles.button, btn === '=' && styles.equalsButton]}
              onPress={() => handleButton(btn)}>
              <Text style={styles.buttonText}>{btn}</Text>
            </TouchableOpacity>
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    justifyContent: 'flex-end',
    paddingBottom: 40,
  },
  display: {
    marginHorizontal: 20,
    marginBottom: 10,
    alignItems: 'flex-end',
  },
  expression: {
    color: '#aaa',
    fontSize: 32,
  },
  result: {
    color: '#fff',
    fontSize: 48,
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 5,
  },
  button: {
    width: Dimensions.get('window').width / 5,
    height: Dimensions.get('window').width / 5,
    borderRadius: 20,
    backgroundColor: '#1f1f1f',
    justifyContent: 'center',
    alignItems: 'center',
  },
  equalsButton: {
    backgroundColor: '#f57c00',
  },
  buttonText: {
    color: 'white',
    fontSize: 28,
  },
});
