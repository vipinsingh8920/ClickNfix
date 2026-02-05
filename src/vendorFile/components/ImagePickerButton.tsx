import React, { useState } from 'react';
import { Alert, TouchableOpacity, Text, StyleSheet } from 'react-native';
import ImagePicker, {
  Image as PickerImage,
} from 'react-native-image-crop-picker';
import colors from '../constants/colors';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import { requestImagePermissions } from '../utils/PermissionsAndroid';
import ImageSourceModal from './ImageSourceModal';

type FileType = {
  uri: string;
  type: string;
  name: string;
};

type Props = {
  onSelect: (file: FileType) => void;
  label: string;
  required?: boolean;
  name: string;
  width: number;
  height: number;
};

const ImagePickerButton: React.FC<Props> = ({
  onSelect,
  label,
  required,
  name,
  width = 800,
  height = 800,
}) => {
  const [visible, setVisible] = useState(false);

  const pickFromCamera = async () => {
    setVisible(false);
    try {
      const img: PickerImage = await ImagePicker.openCamera({
        width: width,
        height: height,
        cropping: true,
        compressImageQuality: 0.8,
        mediaType: 'photo',
      });
      onSelect({
        uri: img.path,
        type: img.mime || 'image/jpeg',
        name: `camera_${Date.now()}.${img.mime?.split('/')[1] || 'jpg'}`,
      });
    } catch (err) {
      console.log('Camera cancelled or failed', err);
    }
  };

  const pickFromGallery = async () => {
    setVisible(false);
    try {
      const img: PickerImage = await ImagePicker.openPicker({
        width: 800,
        height: 800,
        cropping: true,
        compressImageQuality: 0.8,
        mediaType: 'photo',
      });

      onSelect({
        uri: img.path,
        type: img.mime || 'image/jpeg',
        name: `gallery_${Date.now()}.${img.mime?.split('/')[1] || 'jpg'}`,
      });
    } catch (err) {
      console.log('Gallery selection cancelled or failed', err);
    }
  };

  const chooseOption = async () => {
    const hasPermission = await requestImagePermissions();
    if (hasPermission) setVisible(true);
    //   if (!hasPermission) {
    //     Alert.alert(
    //       "Permission Denied",
    //       "Please enable camera and storage permissions in settings."
    //     );
    //     return;
    //   }

    // Alert.alert(
    //     "Select Image",
    //     "Choose an option",
    //     [
    //       { text: "📷 Camera", onPress: pickFromCamera },
    //       { text: "🖼️ Gallery", onPress: pickFromGallery },
    //       { text: "Cancel", style: "cancel" }
    //     ]
    //   );
  };

  return (
    <>
      <Text style={styles.label}>
        {label}
        {required && <Text style={styles.required}> *</Text>}
      </Text>
      <TouchableOpacity style={styles.button} onPress={chooseOption}>
        <Text style={styles.text}>📷 {name}</Text>
      </TouchableOpacity>
      <ImageSourceModal
        visible={visible}
        onClose={() => setVisible(false)}
        onCamera={pickFromCamera}
        onGallery={pickFromGallery}
      />
    </>
  );
};

export default ImagePickerButton;

const styles = StyleSheet.create({
  button: {
    height: 100,
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: 10,
    marginBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  text: {
    color: colors.lightText,
    fontSize: responsiveFontSize(2.2),
  },
  required: {
    color: colors.danger,
  },
  label: {
    color: colors.secondary,
    marginBottom: 6,
    fontWeight: '500',
    fontSize: responsiveFontSize(2.2),
  },
});
