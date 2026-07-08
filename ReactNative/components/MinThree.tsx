import React, { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";

const MinThree = () => {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");
  const [min, setMin] = useState("");

  const findMin = () => {
    setMin(Math.min(Number(a), Number(b), Number(c)).toString());
  };

  return (
    <View style={{ padding: 10 }}>
      <Text>First Number</Text>
      <TextInput
        style={{ borderWidth: 1 }}
        keyboardType="numeric"
        value={a}
        onChangeText={setA}
      />

      <Text>Second Number</Text>
      <TextInput
        style={{ borderWidth: 1 }}
        keyboardType="numeric"
        value={b}
        onChangeText={setB}
      />

      <Text>Third Number</Text>
      <TextInput
        style={{ borderWidth: 1, marginBottom: 10 }}
        keyboardType="numeric"
        value={c}
        onChangeText={setC}
      />

      <Button title="Find Min" onPress={findMin} />

      <Text>Min = {min}</Text>
    </View>
  );
};

export default MinThree;