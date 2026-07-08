import React, { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";

const Hailstone = () => {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState("");

  const generate = () => {
    let n = Number(number);
    let sequence = "";

    while (n > 1) {
      sequence += n + " ";
      if (n % 2 === 0) {
        n = n / 2;
      } else {
        n = n * 3 + 1;
      }
    }

    sequence += "1";

    setResult(sequence);
  };

  return (
    <View style={{ padding: 10 }}>
      <Text>Enter Number</Text>

      <TextInput
        style={{ borderWidth: 1, marginBottom: 10 }}
        keyboardType="numeric"
        value={number}
        onChangeText={setNumber}
      />

      <Button title="Generate" onPress={generate} />

      <Text>{result}</Text>
    </View>
  );
};

export default Hailstone;