import {
    StyleSheet,
    Text,
    TouchableOpacity,
    TouchableOpacityProps,
    View,
  } from 'react-native';
  import React from 'react';
  import { screenHeight } from '../../utils/constants';
  
  interface CustomButtonProps extends TouchableOpacityProps {
    title: string;
  }
  
  const CustomButton: React.FC<CustomButtonProps> = ({ title, style, ...rest }) => {
    return (
      <TouchableOpacity {...rest} style={[styles.container, style]}>
        <Text style={styles.text}>{title}</Text>
      </TouchableOpacity>
    );
  };
  
  export default CustomButton;
  
  const styles = StyleSheet.create({
    container: {
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#37d67a',
      margin: 10,
      minHeight: screenHeight * 0.07,
      borderRadius: 10,
    },
    text: {
      fontSize: 24,
      color: 'white',
      fontWeight: '600',
    },
  });
  