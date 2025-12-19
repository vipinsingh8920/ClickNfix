import React, { FC } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import COLORS from './Colors';


type ButtonHeaderProps = {
  title: string;
  onBackPress: () => void;
  onButtonPress:()=>void;
  btntxt:string;
};

const ButtonHeader:FC<ButtonHeaderProps> = ({ title, onBackPress,onButtonPress,btntxt }) => {
  return (
    <View style={styles.header}>
        <View style={{flexDirection: 'row',alignItems: 'center'}}>
      <TouchableOpacity onPress={onBackPress} style={styles.backButton}>
        <Ionicons name="arrow-back" size={24} color="#000" />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>{title}</Text>
      </View>
      <TouchableOpacity style={styles.serviceAddButton}  onPress={onButtonPress} >
       <Text style={styles.serviceAddText}>{btntxt}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ButtonHeader;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:'space-between',
    height: 50,
    paddingHorizontal: 10,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  backButton: {
    padding: 8,
    marginRight: 10,
  },
  headerTitle: {
    color:COLORS.dark,
    fontSize: 18,
    fontWeight: 'bold',
  },
  serviceAddButton: {
    backgroundColor: COLORS.primary,
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  serviceAddText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '600',
  },
});
