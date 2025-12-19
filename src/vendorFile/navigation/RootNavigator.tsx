// src/navigation/index.js
import React from 'react';
//import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createStackNavigator } from '@react-navigation/stack';
import AuthNavigator from './AuthNavigator';
import MainNavigator from './MainNavigator';
import CheckCredentailsScreen from './CheckCredentailsScreen';
import UserChatScreen from '../view/chat/UserChatScreen';
import UserDetailScreenVendor from '../view/chat/UserDetailScreen';
const Stack = createStackNavigator();

const RootNavigator = () => (
  <Stack.Navigator  screenOptions={{ headerShown: false }}>
    <Stack.Screen name="CheckCredentailsScreen" component={CheckCredentailsScreen} />
    <Stack.Screen name="AuthNavigator" component={AuthNavigator} />
    <Stack.Screen name="MainNavigator" component={MainNavigator} />
    <Stack.Screen name="UserChatScreen" component={UserChatScreen} />
    <Stack.Screen name="UserDetailScreenVendor" component={UserDetailScreenVendor} />
  </Stack.Navigator>
);

export default RootNavigator;
