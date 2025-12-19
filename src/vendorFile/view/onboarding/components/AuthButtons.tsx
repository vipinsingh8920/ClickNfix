import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function AuthButtons({ onLogin, onRegister }:any) {
  return (
    <View style={styles.authRow}>
      <TouchableOpacity style={[styles.authButton, styles.loginBtn]} onPress={onLogin}>
        <Text style={[styles.authText, styles.loginText]}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.authButton, styles.registerBtn]} onPress={onRegister}>
        <Text style={[styles.authText, styles.registerText]}>Register</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  authRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 25,
    marginBottom: 30,
    gap: 10,
  },
  authButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: 'center',
  },
  loginBtn: {
    backgroundColor: '#f0f0f0',
  },
  registerBtn: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#2575FC',
  },
  authText: {
    fontSize: 16,
    fontWeight: '600',
  },
  loginText: {
    color: '#0F3C91',
  },
  registerText: {
    color: '#2575FC',
  },
});
