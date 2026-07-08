import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";

const EmployeeForm = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [job, setJob] = useState("");

  return (
    <View style={{ padding: 10 }}>
      <Text>Full Name</Text>
      <TextInput
        placeholder="Enter name"
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Text>Age</Text>
      <TextInput
        placeholder="Enter age"
        value={age}
        onChangeText={setAge}
        keyboardType="numeric"
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Text>Occupation</Text>
      <TextInput
        placeholder="Enter occupation"
        value={job}
        onChangeText={setJob}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Button
        title="Update"
        onPress={() => Alert.alert("Update successful!")}
      />
    </View>
  );
};

export default EmployeeForm;