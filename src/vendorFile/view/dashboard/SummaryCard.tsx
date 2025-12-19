import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

export default function SummaryCard({ title, value, icon }:any) {
  return (
    <View style={styles.card}>
      <Icon name={icon} size={24} color="#3b82f6" />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#f1f5f9',
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
  },
  title: { fontSize: 14, color: '#555', marginTop: 4 },
  value: { fontSize: 20, fontWeight: 'bold', color: '#111', marginTop: 6 },
});
