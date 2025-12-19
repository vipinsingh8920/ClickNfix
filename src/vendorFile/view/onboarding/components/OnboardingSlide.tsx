import React from 'react';
import { View, Text, Image, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default function OnboardingSlide({ title, title2, subtitle, image }:any) {
  return (
    <View style={[styles.slide, { width }]}>
      <Text style={styles.title}>{title}</Text>
      {title2=='logo'?<Image
              source={require('../../../assets/image/logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />:
      <Text style={styles.title2}>{title2}</Text>}
      <Text style={styles.subtitle}>{subtitle}</Text>
      <Image source={image} style={styles.image} resizeMode="contain" />
    </View>
  );
}

const styles = StyleSheet.create({
  slide: {
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
    color: '#0F3C91',
  },
  title2: {
    fontSize: 36,
    fontWeight: '700',
    color: '#1E50B2',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#5e6a81',
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  image: {
    width: '90%',
    height: 260,
    marginTop: 10,
  },
  logo: {
    width: 160,
    height: 60,
  },
});
