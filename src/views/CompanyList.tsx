import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  TextInput,
  SafeAreaView,
} from 'react-native';
import ChatUserItem from './chat/ChatUserItem';
import COLORS from '../components/Colors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PaginatedList, PaginatedListRef } from '../components/PaginatedList';

type Service = {
  id: string;
  service_category: string;
  category_icon: string;
  status: string;
  created_at: string;
  is_upcoming: any;
};

const ChatUserListScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const listRef = useRef<PaginatedListRef>(null);

  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView
      style={[
        styles.container,
        { marginBottom: insets.bottom, paddingTop: insets.top },
      ]}
    >
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Search"
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={styles.searchInput}
          placeholderTextColor="#999"
        />
      </View>
      <PaginatedList<Service>
        ref={listRef}
        endpoint={`accept-request-list-user/${global?.id}`}
        renderItem={({ item }) => <ChatUserItem userData={item} />}
        keyExtractor={item => item.id}
        searchQuery={searchQuery}
      />
    </SafeAreaView>
  );
};

export default ChatUserListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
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

// import React, { useEffect, useState } from 'react';
// import { View, Text, StyleSheet, Button, Platform, PermissionsAndroid, Alert } from 'react-native';
// import Geolocation from '@react-native-community/geolocation';

// const CompanyList = () => {
//   const [location, setLocation] = useState<any>(null);

//   // Request permission for Android
//   const requestLocationPermission = async () => {
//     if (Platform.OS === 'android') {
//       try {
//         const granted = await PermissionsAndroid.request(
//           PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
//           {
//             title: 'Location Permission',
//             message: 'We need your location to show your position',
//             buttonNeutral: 'Ask Me Later',
//             buttonNegative: 'Cancel',
//             buttonPositive: 'OK',
//           }
//         );
//         return granted === PermissionsAndroid.RESULTS.GRANTED;
//       } catch (err) {
//         console.warn(err);
//         return false;
//       }
//     } else {
//       return true;
//     }
//   };

//   const getCurrentLocation = async () => {
//     const hasPermission = await requestLocationPermission();
//     if (!hasPermission) {
//       Alert.alert('Permission denied', 'Cannot access location');
//       return;
//     }

//     Geolocation.getCurrentPosition(
//       position => {
//         console.log('Position:', position);
//         setLocation(position);
//       },
//       error => {
//         console.log('Location error:', error);
//         Alert.alert('Error', error.message);
//       },
//       {
//         enableHighAccuracy: true,
//         timeout: 30000,
//         maximumAge: 10000,
//         forceRequestLocation: true, // important for Android
//       }
//     );
//   };

//   useEffect(() => {
//     getCurrentLocation();
//   }, []);

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Company List</Text>
//       {location ? (
//         <View style={styles.locationContainer}>
//           <Text>Latitude: {location.coords.latitude}</Text>
//           <Text>Longitude: {location.coords.longitude}</Text>
//           <Text>Accuracy: {location.coords.accuracy} meters</Text>
//         </View>
//       ) : (
//         <Text>Getting location...</Text>
//       )}
//       <Button title="Refresh Location" onPress={getCurrentLocation} />
//     </View>
//   );
// };

// export default CompanyList;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 16,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   title: {
//     fontSize: 20,
//     fontWeight: '600',
//     marginBottom: 16,
//   },
//   locationContainer: {
//     marginVertical: 20,
//     alignItems: 'center',
//   },
// });
