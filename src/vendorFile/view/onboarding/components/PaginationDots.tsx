import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function PaginationDots({ total, activeIndex }) {
  return (
    <View style={styles.pagination}>
      {Array.from({ length: total }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.dot,
            activeIndex === i ? styles.activeDot : styles.inactiveDot,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 14,
    gap: 6,
  },
  dot: {
    borderRadius: 5,
    marginHorizontal: 4,
    transitionDuration: '150ms',
  },
  activeDot: {
    width: 10,
    height: 10,
    backgroundColor: '#2575FC',
  },
  inactiveDot: {
    width: 8,
    height: 8,
    backgroundColor: '#d3d3d3',
  },
});
