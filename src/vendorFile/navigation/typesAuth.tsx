// src/navigation/types.ts
import { NativeStackScreenProps } from '@react-navigation/native-stack';

// Root stack params
export type AuthRootStackParamList = {
  OnboardingScreen: undefined;
  LoginScreen: undefined;
  RegisterScreen: undefined;
  ForgotScreen: undefined;
  CheckCredentailsScreen:undefined;
  MainNavigator:undefined;
  AuthNavigator:undefined;
};

// Props helpers
export type DashboardProps = NativeStackScreenProps<AuthRootStackParamList, 'OnboardingScreen'>;
export type LoginScreen = NativeStackScreenProps<AuthRootStackParamList, 'LoginScreen'>;
export type RegisterScreen = NativeStackScreenProps<AuthRootStackParamList, 'RegisterScreen'>;
export type ForgotScreen = NativeStackScreenProps<AuthRootStackParamList, 'ForgotScreen'>;
export type CheckCredentailsScreen = NativeStackScreenProps<AuthRootStackParamList, 'CheckCredentailsScreen'>;
export type MainNavigator = NativeStackScreenProps<AuthRootStackParamList, 'MainNavigator'>;
export type AuthNavigator = NativeStackScreenProps<AuthRootStackParamList, 'AuthNavigator'>;



