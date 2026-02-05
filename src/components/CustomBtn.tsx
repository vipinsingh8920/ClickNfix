import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import * as colors from '../assets/css/Colors';
import { bold } from '../config/Constants';

interface CustomBtnProps {
  onPress: () => void;
  title?: string;
}

const CustomBtn: React.FC<CustomBtnProps> = ({
  onPress,
  title = 'Sign Up',
}) => {
  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onPress}>
      <LinearGradient
        colors={[colors.theme_bg, '#5F8BFF']}
        style={styles.button}
      >
        <Text style={styles.buttonText}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default CustomBtn;


const styles = StyleSheet.create({
  button: {
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontFamily: bold,
    fontSize: 16,
  },
});
