import React, { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";

const FirstLastDigit = () => {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState("");

  const calculate = () => {
    const num = number.toString();
    const first = Number(num[0]);
    const last = Number(num[num.length - 1]);

    setResult((first + last).toString());
  };

  return (
    <View style={{ padding: 10 }}>
      <Text>Enter a number</Text>

      <TextInput
        style={{ borderWidth: 1, marginBottom: 10 }}
        keyboardType="numeric"
        value={number}
        onChangeText={setNumber}
      />

      <Button title="Calculate" onPress={calculate} />

      <Text>Result: {result}</Text>
    </View>
  );
};

export default FirstLastDigit;