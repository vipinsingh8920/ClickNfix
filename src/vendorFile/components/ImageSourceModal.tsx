import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable,
} from 'react-native';
import colors from '../constants/colors';
import { responsiveFontSize } from 'react-native-responsive-dimensions';

type Props = {
  visible: boolean;
  onClose: () => void;
  onCamera: () => void;
  onGallery: () => void;
};

const ImageSourceModal: React.FC<Props> = ({
  visible,
  onClose,
  onCamera,
  onGallery,
}) => {
  return (
    <Modal visible={visible} transparent animationType="slide">
      <Pressable style={styles.overlay} onPress={onClose} />

      <View style={styles.container}>
        <Text style={styles.title}>Select Image</Text>

        <TouchableOpacity style={styles.option} onPress={onCamera}>
          <Text style={styles.icon}>📷</Text>
          <Text style={styles.optionText}>Take Photo</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option} onPress={onGallery}>
          <Text style={styles.icon}>🖼️</Text>
          <Text style={styles.optionText}>Choose from Gallery</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancel} onPress={onClose}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export default ImageSourceModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  container: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
  title: {
    fontSize: responsiveFontSize(2.4),
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 20,
    color: colors.secondary,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  icon: {
    fontSize: 22,
    marginRight: 14,
  },
  optionText: {
    fontSize: responsiveFontSize(2.2),
    color: colors.darkText,
  },
  cancel: {
    marginTop: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  cancelText: {
    fontSize: responsiveFontSize(2.2),
    color: colors.danger,
    fontWeight: '600',
  },
});
