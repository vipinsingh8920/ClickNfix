// src/navigation/index.tsx
import React from 'react';
//import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createStackNavigator } from '@react-navigation/stack';
import OnboardingScreen from '../view/onboarding/OnboardingScreen';
import LoginScreen from '../view/login/LoginScreen';
import RegisterScreen from '../view/register/RegisterScreen';
import ForgotScreen from '../view/forgot/ForgotScreen';
import { AuthRootStackParamList } from './typesAuth';

const Stack = createStackNavigator<AuthRootStackParamList>();

const AuthNavigator: React.FC = () => (
  <Stack.Navigator  screenOptions={{ headerShown: false }}  initialRouteName="OnboardingScreen">
    <Stack.Screen
      name="OnboardingScreen"
      component={OnboardingScreen}/>
        <Stack.Screen
      name="LoginScreen"
      component={LoginScreen}/>
          <Stack.Screen
      name="RegisterScreen"
      component={RegisterScreen}/>
          <Stack.Screen
      name="ForgotScreen"
      component={ForgotScreen}/>  

  </Stack.Navigator>
);

export default AuthNavigator;
