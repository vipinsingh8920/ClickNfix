import React, { useState } from 'react';
import {
  Image,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import TextField from '../components/TextField';
import styles from '../vendorFile/constants/styles';
import Header from '../vendorFile/components/Header';
import { post } from '../components/axios';
import Loader from '../components/Loader';
import { showError, showSuccess } from '../utils/Message';

const ForgotPass = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  // Email validation function
  const validateEmail = value => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value);
  };

  const handleResetPassword = async () => {
    const cleanEmail = email.trim();
    if (!cleanEmail) {
      showError('Email is required.');
      return;
    }

    if (!validateEmail(cleanEmail)) {
      showError('Please enter a valid email address.');
      return;
    }

    if (loading) return;

    try {
      setLoading(true);

      const result = await post('auth/forgot-password', { email: cleanEmail });
      console.log('object', result);
      setLoading(false);

      if (result?.data?.status == true) {
        showSuccess(result?.data?.message || 'Reset link sent successfully!');
        setEmail('');
        navigation.goBack();
      } else {
        showError(result?.data?.message || 'Something went wrong.');
      }
    } catch (error) {
      setLoading(false);

      const message =
        error?.response?.data?.message || 'Server error, please try again.';

      showError(message);

      console.log('Forgot Password Error:', error);
    }
  };

  return (
    <SafeAreaView style={[styles.container]}>
      <Loader visible={loading} />
      <Header title="Forgot Password" />

      <View style={{ paddingHorizontal: 20, marginTop: 10 }}>
        <View style={styles.logoBody}>
          <Image
            source={require('../assets/img/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <TextField
          label="Email Address"
          value={email}
          onChangeText={setEmail}
          placeholder="Enter your registered email"
          iconName="email"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TouchableOpacity
          style={[styles.loginButton, { marginTop: 10 }]}
          onPress={handleResetPassword}
        >
          <Text style={styles.loginText}>Reset Password</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default ForgotPass;
