import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Platform,
  SafeAreaView,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Header from '../../components/Header';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const HelpdeskScreen = () => {
  const headquartersAddress =
    '123 Main Street, Downtown\nNew York, NY 10001, USA';
  const contactMobile = '+1 555-123-4567';
  const contactEmail = 'support@example.com';
  const insets = useSafeAreaInsets();

  const handleCall = () => Linking.openURL(`tel:${contactMobile}`);
  const handleEmail = () => Linking.openURL(`mailto:${contactEmail}`);

  return (
    <SafeAreaView
      style={{ flex: 1, paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      <Header title="Helpdesk" />
      <View style={styles.container}>
        <Text style={styles.title}>Helpdesk</Text>

        <View style={styles.card}>
          <Ionicons
            name="location-sharp"
            size={28}
            color="#4A90E2"
            style={styles.icon}
          />
          <View style={styles.info}>
            <Text style={styles.label}>Headquarters</Text>
            <Text style={styles.text}>{headquartersAddress}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.card} onPress={handleCall}>
          <Ionicons name="call" size={28} color="#4A90E2" style={styles.icon} />
          <View style={styles.info}>
            <Text style={styles.label}>Call Us</Text>
            <Text style={[styles.text, styles.link]}>{contactMobile}</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={handleEmail}>
          <MaterialIcons
            name="email"
            size={28}
            color="#4A90E2"
            style={styles.icon}
          />
          <View style={styles.info}>
            <Text style={styles.label}>Email Support</Text>
            <Text style={[styles.text, styles.link]}>{contactEmail}</Text>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 40 : 0,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginVertical: 20,
    color: '#1F2937',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  icon: {
    marginRight: 12,
    marginTop: 4,
  },
  info: {
    flex: 1,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 4,
  },
  text: {
    fontSize: 15,
    color: '#4B5563',
  },
  link: {
    color: '#2563EB',
  },
});

export default HelpdeskScreen;
