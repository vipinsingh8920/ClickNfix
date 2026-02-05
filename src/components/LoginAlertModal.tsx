import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import * as colors from '../assets/css/Colors';
import { bold, regular } from '../config/Constants';
import COLORS from './Colors';
import { useNavigation } from '@react-navigation/native';

interface Props {
  visible: boolean;
  onClose: () => void;
}

const LoginAlertModal: React.FC<Props> = ({ visible, onClose }) => {
  const navigation = useNavigation();

  const goToLogin = () => {
    onClose();
    navigation.navigate('CheckPhone');
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
    >
      {/* BACKDROP */}
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.modalContainer}>
          {/* ICON / IMAGE */}
          <View style={styles.iconContainer}>
            <Image
              source={require('../assets/img/logo.png')}
              style={styles.icon}
              resizeMode="contain"
            />
          </View>

          {/* TEXT */}
          <Text style={styles.title}>Login Required</Text>
          <Text style={styles.subtitle}>
            Please login to continue and access this feature.
          </Text>

          {/* ACTION BUTTON */}
          <LinearGradient
            colors={[colors.theme_bg, '#5F8BFF']}
            style={styles.loginBtn}
          >
            <TouchableOpacity onPress={goToLogin}>
              <Text style={styles.loginText}>Login Now</Text>
            </TouchableOpacity>
          </LinearGradient>

          {/* CANCEL */}
          <TouchableOpacity onPress={onClose} style={styles.cancelBtn}>
            <Text style={styles.cancelText}>Maybe Later</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

export default LoginAlertModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalContainer: {
    width: '85%',
    backgroundColor: COLORS.white,
    borderRadius: 22,
    padding: 25,
    alignItems: 'center',

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.15,
    shadowRadius: 18,
    elevation: 6,
  },

  iconContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#F4F7FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },

  icon: {
    width: 60,
    height: 60,
  },

  title: {
    fontSize: 20,
    fontFamily: bold,
    color: COLORS.dark,
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 14,
    fontFamily: regular,
    color: colors.grey,
    textAlign: 'center',
    marginBottom: 20,
  },

  loginBtn: {
    width: '100%',
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loginText: {
    color: '#fff',
    fontFamily: bold,
    fontSize: 16,
  },

  cancelBtn: {
    marginTop: 14,
  },

  cancelText: {
    fontSize: 14,
    fontFamily: regular,
    color: colors.grey,
  },
});
