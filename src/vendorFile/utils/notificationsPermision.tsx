import { Platform, PermissionsAndroid } from "react-native";
import messaging from "@react-native-firebase/messaging";
import { AsyncGet, AsyncRemove, AsyncSet } from "./AsyncGetSet";


const FCM_TOKEN_KEY = "FCM_TOKEN";

/**
 * Request notification permission (Android + iOS)
 * Returns: boolean (granted or not)
 */
export async function requestNotificationPermission(): Promise<boolean> {
  try {
    if (Platform.OS === "ios") {
      const authStatus = await messaging().requestPermission({
        alert: true,
        announcement: true,
        badge: true,
        carPlay: true,
        sound: true,
      });

      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

      return enabled;
    } else if (Platform.OS === "android") {
      if (Platform.Version >= 33) {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      }
      return true;
    }
    return false;
  } catch (error) {
    console.error("Error requesting notification permission:", error);
    return false;
  }
}

/**
 * Get FCM token and store in AsyncStorage (if not already stored)
 */
export async function getAndSaveFcmToken(): Promise<string | null> {
  try {
    const hasPermission = await requestNotificationPermission();
    if (!hasPermission) return null;

    // Check if token already exists in AsyncStorage
    const existingToken = await AsyncGet(FCM_TOKEN_KEY,'string');
    if (existingToken) {
      return existingToken; // Return saved token
    }
    
    // Get new token from Firebase
    const newToken = await messaging().getToken();
    if (newToken) {
      await AsyncSet(FCM_TOKEN_KEY, newToken,'string');
      return newToken;
    }
   
    return null;
  } catch (error) {
    console.error("Error getting/saving FCM token:", error);
    return null;
  }
}

/**
 * Get token from storage (without requesting new one)
 */
export async function getStoredFcmToken(): Promise<string | null> {
  try {
    return await  AsyncGet(FCM_TOKEN_KEY,'string');;
  } catch (error) {
    console.error("Error fetching FCM token from storage:", error);
    return null;
  }
}

/**
 * Clear token from storage (useful for logout)
 */
export async function clearFcmToken(): Promise<void> {
  try {
    await AsyncRemove(FCM_TOKEN_KEY);
  } catch (error) {
    console.error("Error clearing FCM token:", error);
  }
}
