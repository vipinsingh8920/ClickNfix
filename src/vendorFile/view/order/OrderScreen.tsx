import React, { useRef, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import colors from '../../constants/colors';
import TextField from '../../components/TextField';
import {
  PaginatedList,
  PaginatedListRef,
} from '../../components/PaginatedList';
import COLORS from '../chat/component/Colors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { img_url } from '../../../config/Constants';

const orders = [
  {
    id: '1',
    partnerName: 'John’s Salon',
    serviceName: 'Haircut',
    categoryName: 'Salon',
    serviceImage: 'https://picsum.photos/120',
    bookingDate: '2025-08-20',
    status: 'Completed',
  },
  {
    id: '2',
    partnerName: 'Beauty Spa',
    serviceName: 'Full Body Massage',
    categoryName: 'Spa',
    serviceImage: 'https://picsum.photos/120',
    bookingDate: '2025-08-21',
    status: 'Pending',
  },
  {
    id: '3',
    partnerName: 'Fitness Hub',
    serviceName: 'Personal Training',
    categoryName: 'Fitness',
    serviceImage: 'https://picsum.photos/120',
    bookingDate: '2025-08-22',
    status: 'Cancelled',
  },
];

type Service = {
  id: string;
  service_category: string;
  category_icon: string;
  status: string;
  created_at: string;
  is_upcoming: any;
};

const statusFilters = ['All', 'Pending', 'Completed', 'Cancelled'];

export default function OrderScreen() {
  const navigation: any = useNavigation();
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const listRef = useRef<PaginatedListRef>(null);

  const insets = useSafeAreaInsets();

  const filteredOrders = orders.filter(item => {
    const matchStatus =
      statusFilter === 'All' ? true : item.status === statusFilter;
    const q = searchQuery.toLowerCase();
    const matchSearch =
      item.partnerName.toLowerCase().includes(q) ||
      item.serviceName.toLowerCase().includes(q) ||
      item.categoryName.toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  const renderOrder = ({ item }: any) => {
    return (
      <TouchableOpacity
        onPress={() => navigation.navigate('OrderServiceView', { data: item })}
        style={styles.timelineRow}
      >
        {/* Status Dot */}
        <View style={styles.timeline}>
          <View
            style={[
              styles.dot,
              item.status === 'Completed'
                ? { backgroundColor: '#4CAF50' }
                : item.status === 'Pending'
                ? { backgroundColor: '#FFC107' }
                : { backgroundColor: '#F44336' },
            ]}
          />
          <View style={styles.line} />
        </View>

        {/* Order Card */}
        <View style={styles.card}>
          <Image
            source={{
              uri: `${img_url}/uploads/${item?.customer?.profile_image}`,
            }}
            style={styles.image}
          />
          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={styles.partner}>{item?.customer?.name}</Text>
            <Text style={styles.service}>
              {item?.service_category?.service_category}
            </Text>
            <Text style={styles.date}>
              📅 {item?.booking_date} {item?.booking_time}
            </Text>
          </View>
          <View
            style={[
              styles.statusPill,
              item.status === 'Completed'
                ? { backgroundColor: '#4CAF50' }
                : item.status === 'Pending'
                ? { backgroundColor: '#FFC107' }
                : { backgroundColor: '#F44336' },
            ]}
          >
            <Text style={styles.statusText}>{item.status}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        { paddingBottom: insets.bottom, paddingTop: insets.top },
      ]}
    >
      <View style={styles.searchBox}>
        <TextField
          value={searchQuery}
          editable="no"
          placeholder="Enter service name"
          iconName="search"
          iconType="material"
          onChangeText={text => setSearchQuery(text)}
        />
      </View>

      {/* Filters */}
      <View style={styles.filterRow}>
        {statusFilters.map(status => (
          <TouchableOpacity
            key={status}
            onPress={() => setStatusFilter(status)}
            style={[
              styles.filterChip,
              statusFilter === status && styles.activeFilterChip,
            ]}
          >
            <Text
              style={[
                styles.filterText,
                statusFilter === status && styles.activeFilterText,
              ]}
            >
              {status}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Orders */}
      <PaginatedList<Service>
        ref={listRef}
        endpoint="service-request/all"
        renderItem={renderOrder}
        keyExtractor={item => item.id}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white, paddingBottom: 60 },
  header: {
    backgroundColor: '#007bff',
    padding: 18,
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
    marginBottom: 12,
    elevation: 3,
  },
  headerText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
    textAlign: 'center',
  },
  searchBox: {
    marginHorizontal: 16,
  },
  searchInput: { flex: 1, padding: 10, fontSize: 14 },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  filterChip: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: '#eee',
  },
  activeFilterChip: { backgroundColor: '#007bff' },
  filterText: {
    fontSize: responsiveFontSize(1.7),
    fontWeight: '600',
    color: '#333',
  },
  activeFilterText: { color: '#fff', fontWeight: '600' },
  timelineRow: { flexDirection: 'row', marginHorizontal: 16, marginBottom: 20 },
  timeline: { alignItems: 'center', width: 30 },
  dot: { width: 12, height: 12, borderRadius: 6, marginTop: 10 },
  line: { width: 2, flex: 1, backgroundColor: '#ddd', marginTop: 2 },
  card: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    elevation: 3,
  },
  image: { width: 60, height: 60, borderRadius: 10 },
  partner: { fontSize: 16, fontWeight: '600', color: colors.textDark },
  service: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.darkGray,
    marginVertical: 2,
  },
  category: { fontSize: 13, color: colors.darkGray },
  date: { fontSize: responsiveFontSize(1.5), color: colors.darkGray },
  statusPill: {
    backgroundColor: '#eee',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 12,
    alignSelf: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.primary,
  },
  statusText: { fontSize: 12, fontWeight: '600', color: '#333' },
  emptyBox: { alignItems: 'center', marginTop: 50 },
  emptyText: { marginTop: 10, fontSize: 16, color: '#777' },
});
