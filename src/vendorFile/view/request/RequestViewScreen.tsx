// screens/RequestViewScreen.js
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Modal,
  Platform,
  Dimensions,
  TouchableOpacity,
  SafeAreaView,
  Linking,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../../components/Header';
import COLORS from '../chat/component/Colors';
import { useRoute } from '@react-navigation/native';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import { get, post } from '../../utils/network/Network';
import Loader from '../../components/Loader';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useDispatch } from 'react-redux';
import { fetchRequestCount } from '../../../config/countThunk';

const { width, height } = Dimensions.get('window');
const RequestViewScreen = () => {
  const route = useRoute();
  const { request }: any = route.params;
  const addressJson = JSON.parse(request.address);
  // Example JSON request
  const navigation: any = useNavigation();
  const [visible, setVisible] = useState(false);
  const [loader_view, setLodaer] = useState(false);
  const [showButton, setShowButton] = useState(true);
  const zoomImage = () => {
    setVisible(!visible);
  };
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await get(
          `emergency-request/update-view-status/${route?.params?.request?.id}`,
        );
        console.log('Request count:', result.data);
        if (result.data.status) {
          dispatch(fetchRequestCount({ userType: 'vendor' }));
        }
      } catch (err) {
        console.log('API ERROR:', err);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    (async () => {
      setLodaer(true);
      const result = await post('emergency-request/check-quotation', {
        request_id: request.id,
      });
      setShowButton(result?.data?.status);
      setLodaer(false);
    })();
  }, []);

  const handlePress = (lat: string, longi: string, address: string) => {
    const latitude = lat;
    const longitude = longi;
    const label = address;

    const url = Platform.select({
      ios: 'maps:' + latitude + ',' + longitude + '?q=' + label,
      android: 'geo:' + latitude + ',' + longitude + '?q=' + label,
    });

    Linking.canOpenURL(url).then(supported => {
      if (supported) {
        return Linking.openURL(url);
      } else {
        const browser_url =
          'https://www.google.de/maps/@' +
          latitude +
          ',' +
          longitude +
          '?q=' +
          label;
        return Linking.openURL(browser_url);
      }
    });
  };

  return (
    <SafeAreaView
      style={{
        backgroundColor: COLORS.white,
        flex: 1,
        paddingBottom: insets.bottom + 80,
        paddingTop: insets.top,
      }}
    >
      <Header title="Emergency request view" />
      <Loader visible={loader_view} />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>{request.title}</Text>
          <Text style={styles.desc}>{request.message}</Text>
          <TouchableOpacity
            style={{ marginVertical: 10 }}
            onPress={() => zoomImage()}
          >
            <Image
              resizeMode="contain"
              source={{ uri: request.image }}
              style={styles.image}
            />
          </TouchableOpacity>
          <View style={[styles.metaRow, { marginTop: 10 }]}>
            <Text style={styles.metaLabel}>📍 Location:</Text>
            <Text style={[styles.metaValue, { width: '75%' }]}>
              {addressJson.address}
            </Text>
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>📅 Date:</Text>
            <Text style={styles.metaValue}>{request.created_at}</Text>
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>⚡ Status:</Text>
            <Text
              style={[
                styles.status,
                request.status === '0'
                  ? styles.statusOpen
                  : request.status === '1'
                  ? styles.statusAccepted
                  : styles.statusClosed,
              ]}
            >
              {request.status == 0 ? 'Open' : 'Accepted'}
            </Text>
          </View>
          {/* <TouchableOpacity style={styles.mapButton} onPress={() => handlePress(addressJson.latitude,addressJson.longitude,addressJson.address)}>
        <Text style={styles.mapButtonText}>📍 View map</Text>
      </TouchableOpacity> */}

          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.locationBtn}
            onPress={() =>
              handlePress(
                addressJson.latitude,
                addressJson.longitude,
                addressJson.address,
              )
            }
          >
            <View style={styles.locationIconWrap}>
              <Ionicons name="location-sharp" size={22} color="#fff" />
            </View>

            <View>
              <Text style={styles.locationTitle}>View Location</Text>
              <Text style={styles.locationSubText}>Open in Maps</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Action button */}
        {showButton && (
          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() =>
              navigation.navigate('SendQuotationScreen', { request: request })
            }
          >
            <Text style={styles.btnText}>Send Quotation</Text>
          </TouchableOpacity>
        )}
        <Modal visible={visible} transparent={true}>
          <View style={styles.modalContainer}>
            <View style={{ marginHorizontal: 10 }}>
              <ScrollView
                maximumZoomScale={5}
                minimumZoomScale={1}
                contentContainerStyle={styles.scrollContainer}
              >
                <Image
                  source={{ uri: request.image }}
                  style={styles.fullImage}
                  resizeMode="contain"
                />
              </ScrollView>

              {/* Close button */}
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setVisible(false)}
              >
                <Text style={styles.closeText}>✕</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
};

export default RequestViewScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: COLORS.white,
    padding: 10,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    shadowColor: COLORS.dark,
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  title: {
    fontSize: responsiveFontSize(2.5),
    fontWeight: '700',
    color: COLORS.dark,
    marginBottom: 8,
  },
  desc: {
    fontSize: responsiveFontSize(2.2),
    color: COLORS.darkGray,
    marginBottom: 12,
    lineHeight: 20,
  },
  imageRow: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  image: {
    width: 240,
    height: 150,
    backgroundColor: COLORS.grey,
    borderRadius: 10,
    marginRight: 10,
  },
  metaRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  metaLabel: {
    fontSize: responsiveFontSize(2.2),
    fontWeight: '600',
    color: COLORS.dark,
    marginRight: 6,
  },
  metaValue: {
    fontSize: responsiveFontSize(2.2),
    color: COLORS.darkGray,
    flexShrink: 1,
  },
  status: {
    fontSize: 14,
    fontWeight: '600',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusOpen: { backgroundColor: COLORS.lightBlue, color: COLORS.blue },
  statusAccepted: { backgroundColor: COLORS.lightGreen, color: COLORS.green },
  statusClosed: { backgroundColor: COLORS.lightRed, color: COLORS.red },
  primaryBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingVertical: 16,
    shadowColor: COLORS.grey,
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  btnText: {
    textAlign: 'center',
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '600',
  },
  thumbnail: {
    width: 150,
    height: 150,
    borderRadius: 10,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: COLORS.transprant,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullImage: {
    width: width,
    height: height,
  },
  closeButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    width: 50,
    height: 50,
    backgroundColor: COLORS.dark,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
  },
  closeText: {
    fontSize: responsiveFontSize(3.1),
    color: COLORS.white,
    fontWeight: 'bold',
  },
  mapButton: {
    flexDirection: 'row', // icon + text side by side
    alignItems: 'center',
    backgroundColor: COLORS.darkGray,
    width: '40%',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    zIndex: 10,
  },
  mapButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  locationBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 14,
    marginTop: 12,
    width: '100%',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },

  locationIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  locationIcon: {
    fontSize: 22,
  },

  locationTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
  },

  locationSubText: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 2,
  },
});
