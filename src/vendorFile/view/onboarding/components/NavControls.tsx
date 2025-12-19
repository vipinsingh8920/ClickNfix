import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function NavControls({ onSkip, onNext, isLast }:any) {
  return (
    <View style={styles.navRow}>
      <TouchableOpacity onPress={onSkip}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.nextBtn} onPress={onNext} activeOpacity={0.85}>
        <Text style={styles.nextText}>
          {isLast ? 'Get Started' : 'Next'}
        </Text>
        <Text style={styles.chevron}>{'›'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  navRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 30,
    alignItems: 'center',
    marginBottom: 8,
  },
  skipText: {
    fontSize: 16,
    color: '#2575FC',
  },
  nextBtn: {
    flexDirection: 'row',
    backgroundColor: '#2575FC',
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 25,
    alignItems: 'center',
  },
  nextText: {
    color: '#fff',
    fontSize: 16,
    marginRight: 6,
    fontWeight: '600',
  },
  chevron: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
  },
});
