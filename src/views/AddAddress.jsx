import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  TextInput,
  FlatList,
  Text,
  TouchableOpacity,
  StyleSheet,
  PermissionsAndroid,
  Platform,
  Keyboard,
  Dimensions,
  Modal,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import axios from 'axios';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import COLORS from '../components/Colors';
import { GOOGLE_API_KEY } from '../components/map/MapKey';
import { grey } from '../assets/css/Colors';
import CustomHeader from '../components/CustomHeader';
import { useNavigation } from '@react-navigation/native';
import TextField from '../components/TextField';
import TextArea from '../components/TextArea';
import { customer_add_address } from '../config/Constants';
import { showSuccess } from '../utils/Message';
import { postData } from '../components/axios';
import Loader from '../components/Loader';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const AddAddress = () => {
  const [address, setAddress] = useState('');
  const [mobile, setMobile] = useState('');
  const [country, setCountry] = useState('');
  const [city, setCity] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  const [fullName, setFullName] = useState('');
  const [landmark, setLandMark] = useState('');
  const [visible, setVisible] = useState(false);
  const [errors, setErrors] = useState('');

  const insets=useSafeAreaInsets();

  const onClose = () => {
    setVisible(false);
  };
  const navigation = useNavigation();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loader, setLoader] = useState(false);
  const [mapLoading, setMapLoading] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const mapRef = useRef(null);

  const requestPermission = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
  };

  const confirmLocationSelection = locationDetails => {
    setVisible(true);
    setAddress(locationDetails.address);
    setCountry(locationDetails.country);
    setCity(locationDetails.city);
    setLatitude(`${locationDetails.latitude}`);
    setLongitude(`${locationDetails.longitude}`);
    setState(locationDetails.state);
    setPincode(`${locationDetails.pincode}`);
  };


  

  const getCurrentLocation = async () => {
    const granted = await requestPermission();
    if (!granted) return;

    setMapLoading(true);

    Geolocation.getCurrentPosition(
      async ({ coords }) => {
        const { latitude, longitude } = coords;
        const res = await axios.get(
          `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${GOOGLE_API_KEY}`,
        );

        const address_components =
          res.data.results[0]?.address_components || [];
        const getComponent = type =>
          address_components.find(c => c.types.includes(type))?.long_name || '';

        const locationDetails = {
          pincode: getComponent('postal_code'), // <-- added
          address: res.data.results[0]?.formatted_address,
          latitude,
          longitude,
          country: getComponent('country'),
          state: getComponent('administrative_area_level_1'),
          city:
            getComponent('locality') ||
            getComponent('administrative_area_level_2') ||
            '',
        };
        setSelectedLocation({ latitude, longitude });

        mapRef.current?.animateToRegion(
          {
            latitude,
            longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          },
          1000,
        );

        setMapLoading(false);
        confirmLocationSelection(locationDetails);
      },
      error => {
        console.warn('Location error:', error);
        setMapLoading(false);
      },
      { enableHighAccuracy: false, timeout: 30000, maximumAge: 10000 },
    );
  };




  const fetchSuggestions = async text => {
    if (text.length < 2) {
      setSuggestions([]);
      return;
    }
    try {
      setLoading(true);
      const res = await axios.get(
        'https://maps.googleapis.com/maps/api/place/autocomplete/json',
        {
          params: {
            input: text,
            key: GOOGLE_API_KEY,
            //components: 'country:in',
          },
        },
      );
      setSuggestions(res.data.predictions);
    } catch (error) {
      console.error('Autocomplete error:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchPlaceDetails = async placeId => {
    setMapLoading(true);
    try {
      const res = await axios.get(
        'https://maps.googleapis.com/maps/api/place/details/json',
        {
          params: {
            place_id: placeId,
            key: GOOGLE_API_KEY,
          },
        },
      );
      const { geometry, address_components, formatted_address } =
        res.data.result;
      const location = geometry.location;

      const getComponent = type =>
        address_components.find(c => c.types.includes(type))?.long_name || '';

      const locationDetails = {
        address: formatted_address,
        pincode: getComponent('postal_code'),
        latitude: location.lat,
        longitude: location.lng,
        country: getComponent('country'),
        state: getComponent('administrative_area_level_1'),
        city:
          getComponent('locality') ||
          getComponent('administrative_area_level_2') ||
          '',
      };

      setSelectedLocation({ latitude: location.lat, longitude: location.lng });
      setQuery('');

      mapRef.current?.animateToRegion(
        {
          latitude: location.lat,
          longitude: location.lng,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        },
        1000,
      );

      confirmLocationSelection(locationDetails);
    } catch (error) {
      console.error('Place detail error:', error);
    } finally {
      setMapLoading(false);
    }
  };

  useEffect(() => {
    const delay = setTimeout(() => {
      fetchSuggestions(query);
    }, 300);
    return () => clearTimeout(delay);
  }, [query]);

  const SubmitAddAddress = async () => {
    if (!address || address.trim() === '') {
      setErrors('errors.address');
      return false;
    }
    if (!fullName || fullName.trim() === '') {
      setErrors('Full name is required');
      return false;
    }

    if (!city || city.trim() === '') {
      setErrors('City is required');
      return false;
    }

    if (!mobile || mobile.trim() === '') {
      setErrors('Mobile number is required');
      return false;
    }

    if (mobile.length !== 10) {
      setErrors('Mobile number must be exactly 10 digits');
      return false;
    }

    try {
      setVisible(false);
      setLoader(true);
      const result = await postData(`${customer_add_address}`, {
        address: address,
        landmark: landmark,
        phone: mobile,
        first_name: fullName,
        city: city,
        state: state,
        pincode: pincode,
        country: country,
        lat: latitude,
        lng: longitude,
        id: global?.id,
      });
      setLoader(false);
      if (result.status === true) {
        navigation.navigate('AddressList');
        showSuccess(result.message);
      }
      console.log('response ......', result.data);
    } catch (err) {
      console.log('error add address', err);
    }
  };

  return (
    <View style={[styles.container,{marginBottom:insets.bottom,paddingTop:insets.top}]}>
      <Loader visible={loader} />
      <CustomHeader
        title="Select Location"
        onBackPress={() => navigation.goBack()}
      />
      <View style={{ flex: 1, marginTop: query ? -330 : 0 }}>
        <MapView
          ref={mapRef}
          style={styles.map}
          initialRegion={{
            latitude: selectedLocation?.latitude || 20.5937,
            longitude: selectedLocation?.longitude || 78.9629,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          }}
        >
          {selectedLocation && (
            <Marker
              coordinate={selectedLocation}
              title="Picked Location"
              pinColor="#007AFF"
            />
          )}
        </MapView>

        <View style={styles.searchWrapper}>
          <Ionicons
            name="search"
            size={20}
            color="#999"
            style={{ marginHorizontal: 8 }}
          />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search for places..."
            placeholderTextColor="#999"
            style={styles.searchInput}
            autoCorrect={false}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Ionicons
                name="close-circle"
                size={20}
                color="#999"
                style={{ marginHorizontal: 8 }}
              />
            </TouchableOpacity>
          )}
        </View>

        {loading && (
          <ActivityIndicator
            size="small"
            color="#007AFF"
            style={{ marginVertical: 10 }}
          />
        )}
        <FlatList
          data={suggestions}
          keyExtractor={item => item.place_id}
          style={styles.suggestionsList}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.suggestionItem}
              onPress={() => {
                setSuggestions([]);
                Keyboard.dismiss();
                fetchPlaceDetails(item.place_id);
              }}
            >
              <Text style={styles.suggestionText}>{item.description}</Text>
            </TouchableOpacity>
          )}
        />

        {mapLoading && (
          <View style={styles.loaderContainer}>
            <ActivityIndicator size="large" color="#007AFF" />
          </View>
        )}
      </View>
      <TouchableOpacity
        style={styles.currentLocationBtn}
        onPress={getCurrentLocation}
      >
        <Ionicons
          name="locate"
          size={20}
          color="#fff"
          style={{ marginRight: 6 }}
        />
        <Text style={styles.buttonText}>Use Current Location</Text>
      </TouchableOpacity>
      <Modal visible={visible} animationType="slide" transparent>
        <View style={{ flex: 1 }}>
          <ScrollView contentContainerStyle={styles.overlay}>
            <View style={styles.modalContainer}>
              {/* Header */}
              <View style={styles.header}>
                <Text style={styles.title}>Location Details</Text>

                <TouchableOpacity onPress={onClose}>
                  <Ionicons name="close" size={24} color="#333" />
                </TouchableOpacity>
              </View>
              {errors && (
                <Text style={[styles.title, { color: COLORS.danger }]}>
                  ⚠️{errors}
                </Text>
              )}
              {/* Input Fields */}
              <TextArea
                label="Address"
                value={address}
                onChangeText={setAddress}
                placeholder="Write your address here..."
                iconType="ionicon"
                iconName="home"
                required
                numberOfLines={4}
              />
              <TextField
                label="landmark"
                value={landmark}
                onChangeText={setLandMark}
                placeholder="Enter landmark"
                iconType="ionicon"
                iconName="business"
              />
              <TextField
                label="Mobile Number"
                value={mobile}
                required
                onChangeText={text => setMobile(text)}
                placeholder="Enter mobile number"
                iconName="phone"
                keyboardType="numeric"
              />

              <TextField
                label="fullName"
                value={fullName}
                required
                onChangeText={setFullName}
                placeholder="Enter full name"
                iconType="AntDesign"
                iconName="user"
              />

              <TextField
                label="City"
                value={city}
                required
                onChangeText={setCity}
                placeholder="Enter city"
                iconType="ionicon"
                iconName="business"
              />

              <TextField
                label="Pincode"
                value={pincode}
                onChangeText={setPincode}
                placeholder="Enter pincode"
                iconType="ionicon"
                iconName="mail"
                keyboardType="numeric"
              />

              {/* Save Button */}
              <TouchableOpacity
                style={styles.saveBtn}
                onPress={SubmitAddAddress}
              >
                <Text style={styles.saveText}>Save</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  header: {
    flexDirection: 'row',
    padding: 15,
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: { fontSize: 18, fontWeight: '600', color: grey },
  map: { width, height: height * 0.4 },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f1f1',
    marginHorizontal: 15,
    marginTop: 10,
    borderRadius: 8,
    height: 42,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#000',
    paddingVertical: 8,
  },
  suggestionsList: {
    maxHeight: 200,
    marginHorizontal: 15,
    marginTop: 5,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  suggestionItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  suggestionText: { fontSize: 15, color: '#333' },
  currentLocationBtn: {
    flexDirection: 'row',
    backgroundColor: COLORS.primary,
    marginHorizontal: 15,
    marginVertical: 10,
    marginTop: 12,
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: COLORS.white,
    fontSize: responsiveFontSize(2.3),
    fontWeight: '600',
  },
  loaderContainer: {
    position: 'absolute',
    top: height * 0.2,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  overlay: {
    paddingVertical: 30,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: width * 0.9,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    elevation: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: { fontSize: 18, fontWeight: '600', color: '#333' },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginVertical: 6,
    paddingHorizontal: 10,
  },
  icon: { marginRight: 8 },
  input: { flex: 1, paddingVertical: 8, fontSize: 15, color: '#000' },
  saveBtn: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 12,
    alignItems: 'center',
  },
  saveText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});

export default AddAddress;
