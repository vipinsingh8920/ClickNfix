import React, { useState } from 'react';
import {
  Image,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import TextField from '../../components/TextField';
import styles from '../../constants/styles';
import Header from '../../components/Header';
import { post } from '../../utils/network/Network';
import Loader from '../../components/Loader';
import { showError, showSuccess } from '../../utils/Message';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ForgotScreen = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
const insets=useSafeAreaInsets();

  const handleResetPassword = async () => {
    try {
      setLoading(true);
      const result = await post('auth/forgot-password', { email: email });
      setLoading(false);
      if (result.data.status) {
        setEmail('');
        showSuccess(result.data.message);
      }
    } catch (error) {
      setLoading(false);
      if (
        (error.response && error.response.status === 500) ||
        error.response.status === 422
      ) {
        showError(error?.response?.data.message);
      }
      console.log(error);
    }
  };

  return (
    <SafeAreaView style={[styles.container,{marginBottom:insets.bottom,paddingTop:insets.top}]}>
      <Loader visible={loading} />
      <Header title="Forgot Password" />
      <View style={{ paddingHorizontal: 20, marginTop: 10 }}>
        <View style={styles.logoBody}>
          <Image
            source={require('../../assets/image/logo.png')}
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

export default ForgotScreen;
