import React from 'react';
import { View, Image, StyleSheet } from 'react-native';

export default function HeaderLogo() {
  return (
    <View style={styles.header}>
      <Image
        source={require('../../../assets/image/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    marginTop: 30,
    paddingHorizontal: 20,
  },
  logo: {
    width: 160,
    height: 60,
  },
});
