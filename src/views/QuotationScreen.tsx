import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  TextInput,
  SafeAreaView,
  TouchableOpacity,
  Text,
} from 'react-native';
import QuotationItem from './chat/QuotationItem';
import COLORS from '../components/Colors';
import { bold } from '../config/Constants';
import { PaginatedList, PaginatedListRef } from '../components/PaginatedList';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


type Service = {
  id: string;
  service_category: string;
  category_icon: string;
  status: string;
  created_at: string;
  is_upcoming: any;
};

const QuotationScreen = () => {
  const listRef = useRef<PaginatedListRef>(null);
  const insets=useSafeAreaInsets();

  return (
    <SafeAreaView style={[styles.container,{marginBottom:insets.bottom,paddingTop:insets.top}]}>
      <View
        style={{
          margin: 6,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexDirection: 'row',
        }}
      >
        <Text style={{ fontFamily: bold, color: COLORS.gray, fontSize: 20 }}>
          All Quotation
        </Text>
      </View>

      <PaginatedList<Service>
        ref={listRef}
        endpoint={`customer/qutation-list/${global.id}`}
        renderItem={({ item }) => <QuotationItem userData={item} />}
        keyExtractor={item => item.id}
      />
    </SafeAreaView>
  );
};

export default QuotationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: 75,
    backgroundColor: COLORS.white,
  },
  tabContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  activeTabButton: {
    borderBottomWidth: 3,
    borderBottomColor: COLORS.primary, // pick your theme color
  },
  tabText: {
    fontSize: 16,
    color: '#888',
    fontWeight: '500',
  },
  activeTabText: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  searchInput: {
    height: 40,
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#333',
  },
});
