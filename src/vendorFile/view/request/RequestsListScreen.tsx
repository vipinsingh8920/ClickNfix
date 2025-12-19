import React, { useCallback, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import COLORS from '../chat/component/Colors';
import {
  PaginatedList,
  PaginatedListRef,
} from '../../components/PaginatedList';
import VectorIcon from '../../utils/VectorIcon';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import messaging from '@react-native-firebase/messaging';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type EmergencyChat = {
  id: string;
  title: string;
  message: string;
  image: string;
  timego: string;
};

export default function RequestsListScreen({ navigation }: any) {
  const notificationListener = useCallback(() => {
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      refeshList();
      console.log('Foreground message-1:', remoteMessage);
    });
    return unsubscribe;
  }, []);

  const insets = useSafeAreaInsets();

  useEffect(() => {
    const unsubscribe = notificationListener();
    return unsubscribe;
  }, [notificationListener]);

  const refeshList = async () => {
    listRef.current?.refresh();
  };

  const listRef = useRef<PaginatedListRef>(null);
  const renderItem = ({ item, index }: { item: any; index: number }) => {
    let addressJson = null;

    const acceptornot = item.reqest_accept;
    const isUnread = item.view_status === 0;

    try {
      // parse only if it's a string
      addressJson =
        typeof item.address === 'string'
          ? JSON.parse(item.address)
          : item.address;
    } catch (e) {
      console.error('Failed to parse address:', e);
      addressJson = { latitude: null, longitude: null, address: '' };
    }
    return (
      <TouchableOpacity
        style={[
          styles.card,
          isUnread && styles.unreadCard,
          {
            borderColor:
              item.type === 'new' || isUnread ? COLORS.green : COLORS.grey,
          },
        ]}
        onPress={() =>
          navigation.navigate('RequestViewScreen', { request: item })
        }
      >
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={styles.title}>{item.title}</Text>
          {item.sent && (
            <View style={styles.labelContainer}>
              <VectorIcon
                set="material"
                name="check-circle"
                size={responsiveFontSize(2.5)}
                color={COLORS.green}
              />
              {acceptornot ? (
                <Text style={styles.label}>Accepted</Text>
              ) : (
                <Text style={styles.label}>Sent</Text>
              )}
            </View>
          )}
          {item.type == 'new' && (
            <View style={styles.labelContainer}>
              <VectorIcon
                set="material"
                name="check-circle"
                size={responsiveFontSize(2)}
                color={COLORS.green}
              />
              <Text style={styles.label}>New</Text>
            </View>
          )}
        </View>
        <Text style={styles.desc}>{item.message}</Text>

        <View style={styles.metaRow}>
          <Text style={[styles.metaText, { width: '70%' }]}>
            📍 {addressJson?.address}
          </Text>
          <Text style={styles.metaText}>⏱ {item.timego}</Text>
        </View>

        <View style={styles.button}>
          <View style={styles.content}>
            <Text style={styles.text}>View</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: insets.bottom + 70, paddingTop: insets.top },
      ]}
    >
      <Text style={styles.header}>All Requests</Text>
      <PaginatedList<EmergencyChat>
        ref={listRef}
        endpoint="emergency-request/list"
        renderItem={renderItem}
        keyExtractor={item => item.id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: 20,
    paddingBottom: 60,
  },
  header: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.dark,
    marginBottom: 20,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    borderWidth: 1.5,
    padding: 16,
    marginBottom: 15,
    shadowColor: COLORS.grey,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.dark,
    marginBottom: 4,
  },
  desc: {
    fontSize: 14,
    color: COLORS.darkGray,
    marginBottom: 10,
  },
  unreadCard: {
    backgroundColor: '#E9FFF2', // light green
    borderWidth: 1.5,
    shadowColor: COLORS.green,
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4, // Android
  },

  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metaText: {
    fontSize: 13,
    color: COLORS.darkGray,
  },
  button: {
    width: 85,
    marginTop: 10,
    backgroundColor: COLORS.primary,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    shadowColor: COLORS.dark,
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 2,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: 4,
  },
  text: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.lightGreen,
    paddingVertical: 4,
    paddingHorizontal: 7,
    borderRadius: 12,
    alignSelf: 'flex-start',
    shadowColor: COLORS.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  label: {
    marginLeft: 5,
    fontSize: responsiveFontSize(1.7),
    fontWeight: '600',
    color: COLORS.green,
  },
});
