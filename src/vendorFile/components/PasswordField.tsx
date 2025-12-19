
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import colors from '../constants/colors';
import VectorIcon from '../utils/VectorIcon';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import COLORS from '../view/chat/component/Colors';

const PasswordField = ({ label, value, onChangeText, placeholder }:any) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputWrapper}>
      <VectorIcon set="material" name="lock" size={22} color={COLORS.dark} style={styles.icon}  />

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          secureTextEntry={!showPassword}
          autoCapitalize="none"
          style={styles.input}
          placeholderTextColor={colors.textLight}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
           <VectorIcon set="ionicon"  name={showPassword ? 'eye-off' : 'eye'} size={22} color={COLORS.dark}  />

        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PasswordField;

const styles = StyleSheet.create({
  container: { marginBottom: 20 },
  label: { color: colors.secondary, marginBottom: 6,fontWeight:'500', fontSize: responsiveFontSize(2.2) },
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
});
