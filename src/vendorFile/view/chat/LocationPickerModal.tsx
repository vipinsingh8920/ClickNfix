import React, { useEffect, useRef, useState } from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, Platform, PermissionsAndroid } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';

const GOOGLE_MAPS_API_KEY = 'YOUR_GOOGLE_MAPS_API_KEY';

const LocationPickerModal = ({ visible, onClose, onLocationSelect }:any) => {
  const [region, setRegion] = useState(null);
  const mapRef = useRef(null);

  useEffect(() => {
    const requestLocationPermission = async () => {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: "Location Permission",
            message: "This app needs access to your location.",
            buttonPositive: "OK",
          }
        );
        if (granted !== PermissionsAndroid.RESULTS.GRANTED) return;
      }
      Geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setRegion({
            latitude,
            longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          });
        },
        (error) => console.log(error.message),
        { enableHighAccuracy: false, timeout: 30000, maximumAge: 10000 }
      );
    };

    if (visible) requestLocationPermission();
  }, [visible]);

  const handlePlaceSelect = (data:any, details:any) => {
    const location = details.geometry.location;
    const newRegion:any = {
      latitude: location.lat,
      longitude: location.lng,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    };
    setRegion(newRegion);
    mapRef.current.animateToRegion(newRegion, 1000);
    onLocationSelect({
      name: data.description,
      latitude: location.lat,
      longitude: location.lng,
    });
    onClose(); // Close modal after selection
  };

  return (
    <Modal visible={visible} animationType="slide">
      <View style={{ flex: 1 }}>
        <GooglePlacesAutocomplete
          placeholder="Search location"
          fetchDetails={true}
          onPress={handlePlaceSelect}
          query={{
            key: GOOGLE_MAPS_API_KEY,
            language: 'en',
          }}
          styles={{
            container: styles.autocompleteContainer,
            listView: { backgroundColor: 'white' },
          }}
        />

        {region && (
          <MapView
            ref={mapRef}
            style={styles.map}
            region={region}
            showsUserLocation={true}
          >
            <Marker coordinate={region} />
          </MapView>
        )}

        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={{ color: 'white' }}>Close</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  autocompleteContainer: {
    position: 'absolute',
    top: 20,
    width: '100%',
    zIndex: 1,
  },
  map: {
    flex: 1,
    marginTop: 60,
  },
  closeButton: {
    backgroundColor: 'black',
    padding: 12,
    alignItems: 'center',
  },
});

export default LocationPickerModal;
