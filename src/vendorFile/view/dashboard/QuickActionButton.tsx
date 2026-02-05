import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { useNavigation } from '@react-navigation/native';
export default function QuickActionButton({ icon, label,navigationPath }:any) {
 const navigation:any = useNavigation();
  return (
    <TouchableOpacity 
    onPress={()=>{
      navigationPath==='OrderScreen'
      ?
      navigation.navigate('OrderListScreen', { screen: 'OrderScreen' })
      :
      navigation.navigate(navigationPath)
    }}
     style={styles.button}>
      <Icon name={icon} size={24} color="#2563eb" />
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: '100%',
    backgroundColor: '#e0f2fe',
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 16,
  },
  label: {
    marginTop: 8,
    fontSize: 12,
    color: '#2563eb',
  },
});
