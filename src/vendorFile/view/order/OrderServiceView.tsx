import { useRoute } from '@react-navigation/native';
import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import VectorIcon from '../../utils/VectorIcon';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import COLORS from '../chat/component/Colors';
import { ucfirst } from '../../utils/UcWords';
import { CurrencyFormate } from '../../utils/CurrencyFormate';

const OrderServiceView = ({ navigation }) => {
  const route = useRoute();
  const { data }: any = route.params;
  const order = {
    user_name: data?.customer?.name,
    service_name: data?.service_category?.service_category,
    promo_code: 'SUMMER2025',
    address: data?.address?.address,
    total: data.total,
    sub_total: data.sub_total,
    items: JSON.parse(data.items),
    booking_date: data.booking_date,
    booking_time: data.booking_time,
    status: data.status, // "Pending", "Cancelled" etc.
  };

  const InfoRow = ({ icon, label, value, isStatus }: any) => (
    <View style={styles.infoRow}>
      <View style={styles.infoLabelWrapper}>
        <Ionicons name={icon} size={20} color="#6B7280" />
        <Text style={styles.infoLabel}>{label}</Text>
      </View>

      {isStatus ? (
        <View
          style={[
            styles.statusBadge,
            value === 'Completed'
              ? styles.statusConfirmed
              : value === 'Pending'
              ? styles.statusPending
              : styles.statusCancelled,
          ]}
        >
          <Text style={styles.statusText}>{value}</Text>
        </View>
      ) : (
        <Text style={styles.infoValue}>{value}</Text>
      )}
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.headerCard}>
        <Ionicons
          name="arrow-back"
          size={25}
          style={{ marginRight: 10, color: 'white' }}
          onPress={() => navigation.goBack()}
        />
        <Text style={styles.headerTitle}>Order Summary</Text>
      </View>

      {/* Order Details */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Order Details</Text>
        <InfoRow icon="person" label="User" value={order.user_name} />
        <InfoRow
          icon="construct"
          label="Service"
          value={`${order.service_name}`}
        />
        {order.promo_code && (
          <InfoRow
            icon="pricetag"
            label="Promo Code"
            value={order.promo_code}
          />
        )}
        <InfoRow icon="location" label="Address" value={order.address} />
        <InfoRow
          icon="calendar"
          label="Booking Date"
          value={order.booking_date}
        />
        <InfoRow icon="time" label="Booking Time" value={order.booking_time} />
        {/* Status Row */}
        <InfoRow
          icon="checkmark-circle"
          label="Status"
          value={order.status}
          isStatus
        />
      </View>

      {/* Items */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Items</Text>
        {order.items.map((item: any, index: number) => (
          <Text key={index} style={styles.itemText}>
            <VectorIcon
              set="ionicon"
              name="checkmark-circle"
              size={responsiveFontSize(2)}
              color={COLORS.green}
            />
            {` `}
            {ucfirst(item.service_name)}
          </Text>
        ))}
      </View>

      {/* Price Summary */}
      <View style={styles.priceCard}>
        <Text style={styles.sectionTitle}>Price Summary</Text>
        <InfoRow
          icon="cart"
          label="Sub Total"
          value={CurrencyFormate(order.sub_total, 'currency')}
        />
        <InfoRow
          icon="receipt"
          label="Total"
          value={CurrencyFormate(order.total, 'currency')}
        />
        <View style={styles.finalRow}>
          <Text style={styles.finalLabel}>Final Payable</Text>
          <Text style={styles.finalValue}>
            {CurrencyFormate(order.sub_total, 'currency')}
          </Text>
        </View>
      </View>
      <View style={{ marginBottom: 62 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  headerCard: {
    backgroundColor: '#4f46e5',
    padding: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '80%',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    paddingVertical: 10,
  },
  infoLabelWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoLabel: {
    marginLeft: 8,
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '600',
  },
  itemText: {
    fontSize: responsiveFontSize(2),
    alignItems: 'center',
    color: COLORS.darkGray,
    paddingVertical: 4,
  },
  priceCard: {
    backgroundColor: '#EEF2FF',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  finalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#D1D5DB',
    marginTop: 12,
    paddingTop: 12,
  },
  finalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  finalValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4f46e5',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusConfirmed: {
    backgroundColor: '#10B981',
  },
  statusPending: {
    backgroundColor: '#F59E0B',
  },
  statusCancelled: {
    backgroundColor: '#EF4444',
  },
  statusText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },
});

export default OrderServiceView;
