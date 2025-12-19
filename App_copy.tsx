import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon, { Icons } from './src/components/Icons';
import * as colors from './src/assets/css/Colors';
import FlashMessage from 'react-native-flash-message';
import { Provider } from 'react-redux';
import { createStore } from 'redux';
import allReducers from './src/reducers';
/* Screens */
import Splash from './src/views/Splash';
import LoginHome from './src/views/LoginHome';
import Faq from './src/views/Faq';
import FaqCategories from './src/views/FaqCategories';
import FaqDetails from './src/views/FaqDetails';
import PrivacyPolicies from './src/views/PrivacyPolicies';
import Otp from './src/views/Otp';
import CheckPhone from './src/views/CheckPhone';
import CreatePassword from './src/views/CreatePassword';
import Password from './src/views/Password';
import TermsAndConditions from './src/views/TermsAndConditions';
import More from './src/views/More';
import Register from './src/views/Register';
import LocationEnable from './src/views/LocationEnable';
import PaymentMethods from './src/views/PaymentMethods';
import SelectCurrentLocation from './src/views/SelectCurrentLocation';
import CurrentLocation from './src/views/CurrentLocation';
import AddressList from './src/views/AddressList';
import AddAddress from './src/views/AddAddress';
import Profile from './src/views/Profile';
import MyBookingDetails from './src/views/MyBookingDetails';
import Search from './src/views/Search';
import OrderRating from './src/views/OrderRating';
import Service from './src/views/Service';
import ServiceDetails from './src/views/ServiceDetails';
import ServiceCart from './src/views/ServiceCart';
import ServicePromoCode from './src/views/ServicePromoCode';
import MyBookings from './src/views/MyBookings';
import ComingSoon from './src/views/ComingSoon';
import QueryList from './src/views/QueryList';
import QueryServiceList from './src/views/QueryServiceList';
import QuerySubmit from './src/views/QuerySubmit';
import Home from './src/views/Home';
import NoInternet from './src/views/NoInternet';
import COLORS from './src/components/Colors';
import Emergency from './src/views/Emergency';
import EmergencyScreen from './src/views/EmergencyScreen';
import CompanyList from './src/views/CompanyList';
import UserDetailScreen from './src/views/chat/UserDetailScreen';
import QuotationScreen from './src/views/QuotationScreen';
import SuccessEmerhencyRequest from './src/views/Emergency/SuccessEmerhencyRequest';
import serviceSucessScreen from './src/views/serviceSucessScreen';
import EmergencyRequest from './src/views/EmergencyRequest';
import EmergencyDetail from './src/views/EmergencyDetail';
import WelcomeScreen from './src/WelcomeScreen';
import CheckCredentailsScreen from './src/vendorFile/navigation/CheckCredentailsScreen';
import AuthNavigator from './src/vendorFile/navigation/AuthNavigator';
import MainNavigator from './src/vendorFile/navigation/MainNavigator';
import UserChatScreen from './src/vendorFile/view/chat/UserChatScreen';

const store = createStore(allReducers);

const Tab = createBottomTabNavigator();

// --- Custom Tab Bar ---
const CustomTabBar = ({ state, descriptors, navigation }: any) => (
  <View style={styles.outerTabBarWrapper}>
    <View style={styles.innerTabBarContainer}>
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        // Icon mapping
        let iconName;
        let type;
        switch (route.name) {
          case 'Home':
            iconName = isFocused ? 'home' : 'home';
            type = Icons.Feather;
            break;
          case 'Bookings':
            iconName = isFocused ? 'file-text' : 'file-text';
            type = Icons.Feather;
            break;
          case 'QueryList':
            iconName = isFocused ? 'chat' : 'chat';
            type = Icons.MaterialIcons;
            break;
          case 'Setting':
            iconName = isFocused ? 'settings' : 'settings';
            type = Icons.Ionicons;
            break;
          case 'Quote':
            iconName = isFocused
              ? 'chatbubble-ellipses-outline'
              : 'chatbubble-ellipses-outline';
            type = Icons.Ionicons;
            break;
          case 'Chat':
            iconName = isFocused
              ? 'chatbubbles-outline'
              : 'chatbubbles-outline';
            type = Icons.Ionicons;
            break;
          default:
            iconName = 'home';
            type = Icons.Feather;
        }

        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            style={styles.tabButton}
            activeOpacity={0.7}
          >
            <View style={[styles.iconWrapper, isFocused && styles.activeTab]}>
              <Icon
                type={type}
                name={iconName}
                color={isFocused ? colors.theme_fg : COLORS.white}
              />
              {isFocused && <Text style={styles.activeText}>{route.name}</Text>}
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  </View>
);
const HomeStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeScreen" component={Home} />
      <Stack.Screen name="EmergencyScreen" component={EmergencyScreen} />
      <Stack.Screen
        name="SuccessEmerhencyRequest"
        component={SuccessEmerhencyRequest}
      />
      <Stack.Screen name="EmergencyRequest" component={EmergencyRequest} />
      <Stack.Screen name="EmergencyDetail" component={EmergencyDetail} />
    </Stack.Navigator>
  );
};

function TabNavigator() {
  return (
    <Tab.Navigator
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Home" component={HomeStack} />
      <Tab.Screen name="Bookings" component={MyBookings} />
      <Tab.Screen name="QueryList" component={QueryList} />
      <Tab.Screen name="Quote" component={QuotationScreen} />
      <Tab.Screen name="Chat" component={CompanyList} />
      <Tab.Screen name="Setting" component={More} />
    </Tab.Navigator>
  );
}

const Stack = createStackNavigator();

function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Splash"
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen
            name="WelcomeScreen"
            component={WelcomeScreen}
            options={{ headerShown: false }}
          />
          {/* vendor file */}
          <Stack.Screen
            name="CheckCredentailsScreen"
            component={CheckCredentailsScreen}
          />
          <Stack.Screen name="AuthNavigator" component={AuthNavigator} />
          <Stack.Screen name="MainNavigator" component={MainNavigator} />
          <Stack.Screen name="UserChatScreen" component={UserChatScreen} />
          {/* vendor file */}
          <Stack.Screen
            name="NoInternet"
            component={NoInternet}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="PaymentMethods"
            component={PaymentMethods}
            options={{ title: 'Select Payment Mode' }}
          />
          <Stack.Screen
            name="Service"
            component={Service}
            options={{ title: ' Services' }}
          />
          <Stack.Screen
            name="ServiceDetails"
            component={ServiceDetails}
            options={({ route }) => ({ title: route.params.title })}
          />
          <Stack.Screen
            name="OrderRating"
            component={OrderRating}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Search"
            component={Search}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="FaqDetails"
            component={FaqDetails}
            options={{ title: 'Faq Details' }}
          />
          <Stack.Screen
            name="ComingSoon"
            component={ComingSoon}
            options={{ title: 'Under Construction' }}
          />
          <Stack.Screen
            name="FaqCategories"
            component={FaqCategories}
            options={{ title: 'Faq Categories' }}
          />
          <Stack.Screen name="Faq" component={Faq} options={{ title: 'Faq' }} />
          <Stack.Screen
            name="Home"
            component={TabNavigator}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="LoginHome"
            component={LoginHome}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Otp"
            component={Otp}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Splash"
            component={Splash}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="CheckPhone"
            component={CheckPhone}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="CreatePassword"
            component={CreatePassword}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Password"
            component={Password}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="PrivacyPolicies"
            component={PrivacyPolicies}
            options={{ title: 'Privacy Policies' }}
          />
          <Stack.Screen
            name="TermsAndConditions"
            component={TermsAndConditions}
            options={{ title: 'Terms and Conditions' }}
          />
          <Stack.Screen
            name="Register"
            component={Register}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="LocationEnable"
            component={LocationEnable}
            options={{ title: 'Location Enable' }}
          />
          <Stack.Screen
            name="SelectCurrentLocation"
            component={SelectCurrentLocation}
            options={{ title: 'Pick your Location' }}
          />
          <Stack.Screen
            name="CurrentLocation"
            component={CurrentLocation}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="AddressList"
            component={AddressList}
            options={{ title: 'Address List' }}
          />
          <Stack.Screen
            name="AddAddress"
            component={AddAddress}
            options={{ title: 'Add Address' }}
          />
          <Stack.Screen
            name="Profile"
            component={Profile}
            options={{ title: 'Profile' }}
          />
          <Stack.Screen
            name="MyBookingDetails"
            component={MyBookingDetails}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="ServiceCart"
            component={ServiceCart}
            options={{ title: 'Service Cart' }}
          />
          <Stack.Screen
            name="ServicePromoCode"
            component={ServicePromoCode}
            options={{ title: 'Service Promo Code' }}
          />
          <Stack.Screen
            name="MyBookings"
            component={MyBookings}
            options={{ title: 'My Bookings' }}
          />
          <Stack.Screen
            name="QuerySubmit"
            component={QuerySubmit}
            options={{ title: 'Submit your query' }}
          />
          <Stack.Screen
            name="QueryServiceList"
            component={QueryServiceList}
            options={{ title: 'Submit your service' }}
          />
          <Stack.Screen name="Emergency" component={Emergency} />
          <Stack.Screen name="UserDetailScreen" component={UserDetailScreen} />
          <Stack.Screen
            name="serviceSucessScreen"
            component={serviceSucessScreen}
          />
        </Stack.Navigator>
        <FlashMessage position="top" duration={8000} />
      </NavigationContainer>
    </Provider>
  );
}

const styles = StyleSheet.create({
  outerTabBarWrapper: {
    position: 'absolute',
    bottom: 20,
    left: 10,
    right: 10,
    borderRadius: 30,
    backgroundColor: '#00AEEF',
    paddingVertical: 10,
    paddingHorizontal: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 10,
  },
  innerTabBarContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tabButton: {
    alignItems: 'center',
  },
  iconWrapper: {
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  activeTab: {
    paddingHorizontal: 12,
    borderRadius: 25,

    height: 45,
    backgroundColor: '#ffffff',
  },
  activeText: {
    color: '#00AEEF',
    fontWeight: '600',
    marginLeft: 8,
  },

  // Screen Styles
  screenContainer: {
    flex: 1,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
  },
});

export default App;

// import React, { useEffect, useState } from 'react';
// import {
//   StyleSheet,
//   Text,
//   View,
//   ActivityIndicator,
//   TouchableOpacity,
//   ScrollView,
// } from 'react-native';

// const App = () => {
//   const [loading, setLoading] = useState(false);
//   const [data, setData] = useState(null);
//   const [error, setError] = useState('');

//   const testFetch = async () => {
//     try {
//       const response = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
//         method: 'GET',
//         headers: {
//           Accept: 'application/json',
//           'Content-Type': 'application/json',
//           'User-Agent': 'Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36 Chrome/95.0 Mobile Safari/537.36',
//         },
//       });
//       console.log('✅ HTTPS test success:', await response.json());
//     } catch (e) {
//       console.log('❌ HTTPS test failed:', e);
//     }
//   }

//   useEffect(()=>{
//     testFetch()
//   },[])

//   return (
//     <View style={styles.container}>
//       <TouchableOpacity  style={styles.button}>
//         <Text style={styles.buttonText}>Fetch Data</Text>
//       </TouchableOpacity>

//       {loading && (
//         <ActivityIndicator
//           size="large"
//           color="#007BFF"
//           style={{ marginTop: 20 }}
//         />
//       )}

//       {error ? <Text style={styles.error}>Error: {String(error)}</Text> : null}

//       {data && (
//         <ScrollView style={styles.scroll}>
//           <Text style={styles.dataText}>{JSON.stringify(data, null, 2)}</Text>
//         </ScrollView>
//       )}
//     </View>
//   );
// };

// export default App;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//     backgroundColor: '#f2f2f2',
//   },
//   button: {
//     backgroundColor: '#007BFF',
//     paddingVertical: 12,
//     paddingHorizontal: 30,
//     borderRadius: 8,
//   },
//   buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
//   error: { marginTop: 20, color: 'red', fontWeight: 'bold' },
//   scroll: { marginTop: 20, width: '100%' },
//   dataText: { color: '#333', fontSize: 14 },
// });
