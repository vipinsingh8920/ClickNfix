// PlacesAutocompleteModal.js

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
  Alert,
  ActivityIndicator,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import axios from 'axios';
import Ionicons from 'react-native-vector-icons/Ionicons';
import COLORS from '../Colors';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import { GOOGLE_API_KEY } from './MapKey';

const { width, height } = Dimensions.get('window');

const PlacesAutocompleteModal = ({ visible, onClose, onLocationConfirm }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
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
    Alert.alert(
      'Confirm Location',
      'Are you sure you want to select this location?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes',
          onPress: () => {
            onLocationConfirm(locationDetails);
            onClose();
            setQuery('');
            setSuggestions([]);
            setSelectedLocation(null);
          },
        },
      ],
      { cancelable: true },
    );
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
          pincode: getComponent('postal_code'),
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
      {
        enableHighAccuracy: false,
        timeout: 30000,
        maximumAge: 5000,
        forceRequestLocation: true,
        showLocationDialog: true,
      },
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

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={styles.container}>
        <View style={{ flex: 1 }}>
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={28} color="#000" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Select Location</Text>
            <View style={{ width: 28 }} />
          </View>

          {!query && (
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
          )}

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
      </View>
    </Modal>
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
  headerTitle: { fontSize: 18, fontWeight: '600', color: COLORS.gray },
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
    maxHeight: 400,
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
});

export default PlacesAutocompleteModal;
