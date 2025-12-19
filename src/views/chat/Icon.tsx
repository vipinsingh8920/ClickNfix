import React from 'react';
import { View, StyleSheet } from 'react-native'; 
import COLORS from './component/Colors';

export const ChatIcon  = ({icon}:any) => {
  return (
    <View style={styles.circle}>
        {icon}     
    </View>
  );
};

const styles = StyleSheet.create({
  circle: {
    width: 62,
    height: 62,
    borderRadius: 40,
    backgroundColor: COLORS.grey, // you can choose any color
    justifyContent: 'center',
    alignItems: 'center',
  },
});