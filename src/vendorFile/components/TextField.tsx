import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import colors from '../constants/colors';
import VectorIcon from '../utils/VectorIcon';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import COLORS from '../view/chat/component/Colors';

interface TextFieldProps {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  keyboardType?: any;
  iconType?: string;
  iconName?: string;
  editable?: string;
  required?: boolean; // 🔹 new prop
}

const TextField: React.FC<TextFieldProps> = ({ label, value, onChangeText, placeholder, keyboardType = 'default', iconName = 'account',iconType="material",editable="no",required = false,  }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {label}
        {required && <Text style={styles.required}> *</Text>}
        </Text>
      <View style={styles.inputWrapper}>
        <VectorIcon set={iconType} name={iconName} size={responsiveFontSize(3.5)} color={COLORS.darkGray} style={styles.icon} />
        <TextInput
          value={value}
          editable={editable=="yes"?false:true}
          onChangeText={onChangeText}
          placeholder={placeholder}
          keyboardType={keyboardType}
          autoCapitalize="none"
          style={[styles.input,{backgroundColor:editable=="no"?COLORS.white:COLORS.light}]}
          placeholderTextColor={colors.textLight}
        />
      </View>
    </View>
  );
};

export default TextField;

const styles = StyleSheet.create({
  container: { marginBottom: 10 },
  label: { color: colors.secondary, marginBottom: 6,fontWeight:'500',fontSize: responsiveFontSize(2.2) },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.gray,
    paddingHorizontal: 12,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: responsiveFontSize(2.3),
    paddingVertical: 12,
    color:colors.dark,
  },
  required: {
    color: colors.danger
  },
});
