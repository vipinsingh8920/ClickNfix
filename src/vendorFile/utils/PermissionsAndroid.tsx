import { PermissionsAndroid, Platform } from 'react-native';

export const requestImagePermissions = async (): Promise<boolean> => {
  if (Platform.OS === 'android') {
    try {
      const permissions =
        Platform.Version >= 33
          ? [
              PermissionsAndroid.PERMISSIONS.CAMERA,
              PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES, // Android 13+
            ]
          : [
              PermissionsAndroid.PERMISSIONS.CAMERA,
              PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
              PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
            ];

      const granted = await PermissionsAndroid.requestMultiple(permissions);

      const allGranted = Object.values(granted).every(
        status => status === PermissionsAndroid.RESULTS.GRANTED
      );

      return allGranted;
    } catch (err) {
      console.warn('Permission request failed:', err);
      return false;
    }
  }
  return true; // iOS prompts automatically
};
