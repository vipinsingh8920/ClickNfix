import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function RecentOrderItem({ orderId, customer, amount, status }:any) {
  const getStatusColor = () => {
    switch (status) {
      case 'Completed': return '#16a34a';
      case 'Pending': return '#eab308';
      case 'Cancelled': return '#dc2626';
      default: return '#6b7280';
    }
  };

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.customer}>{customer}</Text>
        <Text style={styles.orderId}>{orderId} • {amount}</Text>
      </View>
      <Text style={[styles.status, { color: getStatusColor() }]}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f9fafb',
    padding: 12,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  customer: { fontSize: 16, fontWeight: '500', color: '#111' },
  orderId: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  status: { fontSize: 14, fontWeight: 'bold' },
});
