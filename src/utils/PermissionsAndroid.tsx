import { Platform,Alert } from 'react-native';
import {
  request,
  PERMISSIONS,
  RESULTS,
  openSettings,
} from "react-native-permissions";
export const requestImagePermissions = async (): Promise<boolean> => {
  try {
    const cameraPermission =
      Platform.OS === "android"
        ? PERMISSIONS.ANDROID.CAMERA
        : PERMISSIONS.IOS.CAMERA;

    // Android 13+ needs READ_MEDIA_IMAGES instead of READ_EXTERNAL_STORAGE
    const storagePermission =
      Platform.OS === "android"
        ? (Platform.Version >= 33
            ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES
            : PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE)
        : PERMISSIONS.IOS.PHOTO_LIBRARY;

    // Request Camera
    const cameraStatus = await request(cameraPermission);
    console.log("📷 Camera Status:", cameraStatus);

    // Request Storage
    const storageStatus = await request(storagePermission);
    console.log("💾 Storage Status:", storageStatus);

    if (
      cameraStatus === RESULTS.GRANTED &&
      storageStatus === RESULTS.GRANTED
    ) {
      console.log("✅ Camera & Storage permissions granted!");
      return true;
    }

    if (
      cameraStatus === RESULTS.BLOCKED ||
      storageStatus === RESULTS.BLOCKED
    ) {
      Alert.alert(
        "Permission Required",
        "Camera and Storage permissions are required. Please enable them in Settings.",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Open Settings", onPress: () => openSettings() },
        ]
      );
      return false;
    }

    console.log("⚠️ Permission denied but not blocked");
    return false;
  } catch (err) {
    console.warn("Permission check error:", err);
    return false;
  }
};
