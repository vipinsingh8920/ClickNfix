// src/navigation/index.tsx
import React, { useEffect, useState } from 'react';

import DashboardScreen from '../view/dashboard/DashboardScreen';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import VectorIcon from '../utils/VectorIcon';
import colors from '../constants/colors';
import ServiceListScreen from '../view/services/servicesListScreen';
import ServiceAddScreen from '../view/services/ServiceAddScreen';
import ServiceEditScreen from '../view/services/ServiceEditScreen';
import ServiceViewScreen from '../view/services/ServiceViewScreen';
import ChatScreen from '../view/chat/ChatScreen';
import OrderScreen from '../view/order/OrderScreen';
import OrderServiceView from '../view/order/OrderServiceView';
import SettingScreen from '../view/setting/SettingScreen';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
//import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createStackNavigator } from '@react-navigation/stack';
import Subservice from '../view/services/subservice/SubService';
import SubServiceListScreen from '../view/services/subservice/SubServiceListScreen';
import SubServiceViewScreen from '../view/services/subservice/SubServiceViewScreen';
import SubServiceEditScreen from '../view/services/subservice/Edit/SubServiceEditScreen';
import ProfileScreen from '../view/setting/ProfileScreen';
import ChangePasswordScreen from '../view/setting/ChangePasswordScreen';
import NotificationScreen from '../view/setting/NotificationScreen';
import ReportScreen from '../view/setting/ReportScreen';
import HelpdeskScreen from '../view/setting/HelpdeskScreen';
import RequestsListScreen from '../view/request/RequestsListScreen';
import RequestViewScreen from '../view/request/RequestViewScreen';
import COLORS from '../view/chat/component/Colors';
import SendQuotationScreen from '../view/request/SendQuotationScreen';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import axios from 'axios';
import { get } from '../utils/network/Network';
import { useDispatch, useSelector } from 'react-redux';
import { setCount } from '../../reducers/countSlice';
import { fetchRequestCount } from '../../config/countThunk';
import { fetchChatCount } from '../../config/msgCountThunk';

const Tab = createBottomTabNavigator();

const Stack = createStackNavigator();

// --- Custom Tab Bar ---
// const CustomTabBar = ({ state, descriptors, navigation }: any) => {
//   const insets = useSafeAreaInsets();
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const result = await get('emergency-request/count');
//         console.log('Request count:', result.data.count);
//         setCount(result?.data?.count || 0);
//       } catch (err) {
//         console.log('API ERROR:', err);
//       }
//     };

//     fetchData();
//   }, []);

//   return (
//     <View style={[styles.outerTabBarWrapper, { marginBottom: insets.bottom }]}>
//       <View style={styles.innerTabBarContainer}>
//         {state.routes.map((route: any, index: number) => {
//           const { options } = descriptors[route.key];
//           const isFocused = state.index === index;

//           const onPress = () => {
//             const event = navigation.emit({
//               type: 'tabPress',
//               target: route.key,
//               canPreventDefault: true,
//             });

//             if (!isFocused && !event.defaultPrevented) {
//               navigation.navigate(route.name);
//             }
//           };

//           // Icon mapping
//           let iconName;
//           let type;
//           let name;
//           switch (route.name) {
//             case 'DashboardScreen':
//               iconName = isFocused ? 'dashboard' : 'dashboard';
//               type = 'FontAwesome';
//               name = 'Dashboard';
//               break;
//             case 'ServiceListScreen':
//               iconName = isFocused ? 'handyman' : 'handyman';
//               type = 'material';
//               name = 'Service';
//               break;
//             case 'OrderListScreen':
//               iconName = isFocused ? 'inventory' : 'inventory';
//               type = 'material';
//               name = 'Order';
//               break;
//             case 'Request':
//               iconName = isFocused ? 'phone' : 'phone';
//               type = 'FontAwesome';
//               name = 'Request';
//               break;
//             case 'ChatScreen':
//               iconName = isFocused
//                 ? 'chatbubbles-outline'
//                 : 'chatbubbles-outline';
//               type = 'ionicon';
//               name = 'Chat';
//               break;
//             case 'SettingListScreen':
//               iconName = isFocused ? 'settings' : 'settings';
//               type = 'ionicon';
//               name = 'Setting';
//               break;

//             default:
//               iconName = 'dashboard';
//               type = 'FontAwesome';
//               name = 'Dashboard';
//           }

//           return (
//             <TouchableOpacity
//               key={route.key}
//               onPress={onPress}
//               style={styles.tabButton}
//               activeOpacity={0.7}
//             >
//               <View style={[styles.iconWrapper, isFocused && styles.activeTab]}>
//                 <VectorIcon
//                   set={type}
//                   name={iconName}
//                   size={responsiveFontSize(3)}
//                   color={isFocused ? colors.primary : colors.white}
//                 />
//                 {isFocused && <Text style={styles.activeText}>{name}</Text>}
//               </View>
//             </TouchableOpacity>
//           );
//         })}
//       </View>
//     </View>
//   );
// };

const CustomTabBar = ({ state, descriptors, navigation }: any) => {
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();
  const count = useSelector(state => state.count.count);
  const chatCount = useSelector(state => state.count.chatCount);

  useEffect(() => {
    dispatch(fetchRequestCount({ userType: 'vendor' }));
    dispatch(fetchChatCount({ userType: 'vendor' }));
  }, []);

  return (
    <View style={[styles.outerTabBarWrapper, { marginBottom: insets.bottom }]}>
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

          let iconName, type, name;
          switch (route.name) {
            case 'DashboardScreen':
              iconName = 'dashboard';
              type = 'FontAwesome';
              name = 'Dashboard';
              break;
            case 'ServiceListScreen':
              iconName = 'handyman';
              type = 'material';
              name = 'Service';
              break;
            case 'OrderListScreen':
              iconName = 'inventory';
              type = 'material';
              name = 'Order';
              break;
            case 'Request':
              iconName = 'phone';
              type = 'FontAwesome';
              name = 'Request';
              break;
            case 'ChatScreen':
              iconName = 'chatbubbles-outline';
              type = 'ionicon';
              name = 'Chat';
              break;
            case 'SettingListScreen':
              iconName = 'settings';
              type = 'ionicon';
              name = 'Setting';
              break;
            default:
              iconName = 'dashboard';
              type = 'FontAwesome';
              name = 'Dashboard';
          }

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              style={styles.tabButton}
              activeOpacity={0.7}
            >
              <View style={[styles.iconWrapper, isFocused && styles.activeTab]}>
                <VectorIcon
                  set={type}
                  name={iconName}
                  size={responsiveFontSize(3)}
                  color={isFocused ? colors.primary : colors.white}
                />

                {route.name === 'Request' && count > 0 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{count}</Text>
                  </View>
                )}

                {route.name === 'ChatScreen' && chatCount > 0 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{chatCount}</Text>
                  </View>
                )}

                {isFocused && <Text style={styles.activeText}>{name}</Text>}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const ServiceStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ServiceList" component={ServiceListScreen} />
      <Stack.Screen name="ServiceAddScreen" component={ServiceAddScreen} />
      <Stack.Screen name="ServiceEditScreen" component={ServiceEditScreen} />
      <Stack.Screen name="ServiceViewScreen" component={ServiceViewScreen} />
      <Stack.Screen name="Subservice" component={Subservice} />
      <Stack.Screen
        name="SubServiceListScreen"
        component={SubServiceListScreen}
      />
      <Stack.Screen
        name="SubServiceViewScreen"
        component={SubServiceViewScreen}
      />
      <Stack.Screen
        name="SubServiceEditScreen"
        component={SubServiceEditScreen}
      />
    </Stack.Navigator>
  );
};
const SettingStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SettingScreen" component={SettingScreen} />
      <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
      <Stack.Screen
        name="ChangePasswordScreen"
        component={ChangePasswordScreen}
      />
      <Stack.Screen name="NotificationScreen" component={NotificationScreen} />
      <Stack.Screen name="ReportScreen" component={ReportScreen} />
      <Stack.Screen name="HelpdeskScreen" component={HelpdeskScreen} />
    </Stack.Navigator>
  );
};

const RequestStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="RequestsListScreen" component={RequestsListScreen} />
      <Stack.Screen name="RequestViewScreen" component={RequestViewScreen} />
      <Stack.Screen
        name="SendQuotationScreen"
        component={SendQuotationScreen}
      />
    </Stack.Navigator>
  );
};
const orderStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="OrderScreen" component={OrderScreen} />
      <Stack.Screen name="OrderServiceView" component={OrderServiceView} />
    </Stack.Navigator>
  );
};

const MainNavigator: React.FC = () => (
  <Tab.Navigator
    tabBar={props => <CustomTabBar {...props} />}
    screenOptions={{ headerShown: false }}
  >
    <Tab.Screen name="DashboardScreen" component={DashboardScreen} />
    <Tab.Screen name="ServiceListScreen" component={ServiceStack} />
    <Tab.Screen name="OrderListScreen" component={orderStack} />
    <Tab.Screen name="Request" component={RequestStack} />
    <Tab.Screen name="ChatScreen" component={ChatScreen} />
    <Tab.Screen name="SettingListScreen" component={SettingStack} />
  </Tab.Navigator>
);

export default MainNavigator;
const styles = StyleSheet.create({
  outerTabBarWrapper: {
    position: 'absolute',
    bottom: 10,
    left: 7,
    right: 7,
    borderRadius: 30,
    backgroundColor: COLORS.primary,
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

  badge: {
    position: 'absolute',
    top: -4,
    right: -10,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: 'red',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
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
