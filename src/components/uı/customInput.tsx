import {
    StyleSheet,
    Text,
    TextInput,
    TextInputProps,
    View,
  } from "react-native";
  import React from 'react';
  import { screenHeight } from '../../utils/constants';
  
  interface CustomInputProps extends TextInputProps {
    label?: string;
    error?: string;
  }
  
  const CustomInput: React.FC<CustomInputProps> = ({ label, error,...rest}) => {
    return (
      <View style={styles.container}>
        {label && <Text style={styles.label}>{label}</Text>}
        <TextInput {...rest} style={styles.input} />
    {error &&    <Text style={styles.error}>{error}</Text>}
      </View>
    );
  };
  
  export default CustomInput;
  
  const styles = StyleSheet.create({
    container: {
      margin: 10,
    },
    input: {
      backgroundColor: '#f6f6f6',
      paddingHorizontal: 10,
      height: screenHeight * 0.07,
      fontSize: 16,
      borderWidth: 0.5,
      borderRadius: 10,
      borderColor: 'gray',
      paddingVertical:11
      
    },
    label: {
      fontSize: 18,
      fontWeight: '600',
      marginVertical: 5,
    },
    error:{
      fontSize: 16,
      fontWeight: '400',
      marginVertical: 5,
      color:"red"
    }
  });
  