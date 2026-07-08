import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Button,
  Alert,
  SafeAreaView,
} from 'react-native';
import EmployeeForm from './components/EmployeeForm';
import FirstLastDigit from './components/FirstLastDigit';
import MinThree from './components/MinThree';
import Hailstone from './components/Hailstone';

// import data from "./Data";
// import Square from "./Square";
// import styles from "./style";

const App = () => {
  return (
    // <ScrollView style={styles.container}>
    //   {data.map((item, index) => (
    //     <Square
    //       key={item}
    //       text={`Square ${index + 1}`}
    //     />
    //   ))}
    // </ScrollView>
    <SafeAreaView>
      <EmployeeForm />
      <FirstLastDigit />
      <MinThree />
      <Hailstone />
    </SafeAreaView>
  );
};
export default App;
