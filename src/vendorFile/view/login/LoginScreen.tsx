import React, { useState } from 'react';
import {
  SafeAreaView,
  Image,
  Text,
  Keyboard,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import PasswordField from '../../components/PasswordField';
import TextField from '../../components/TextField';
import styles from '../../constants/styles';
import { useNavigation } from '@react-navigation/native';
import { validateEmail } from './validateLoginForm';
import { showError } from '../../utils/Message';
import Loader from '../../components/Loader';
import { AsyncSet } from '../../utils/AsyncGetSet';
import { post } from '../../utils/network/Network';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // const {loading} = useAppSelector(state => state.user);
  const [loading, setLoading] = useState(false);
  const navigation: any = useNavigation();
  const handleLogin = async () => {
    const emailError = validateEmail(email);
    if (emailError) {
      showError(emailError);
      return;
    }
    if (!password) {
      showError('Please fill password field!');
      return;
    }
    try {
      setLoading(true);
      const results: any = await post('auth/login', {
        email,
        password,
        fcmToken: global?.fcm_token,
      });
      if (results?.data?.status) {
        await AsyncSet('userDetail', results?.data?.data, 'array');
        navigation.navigate('CheckCredentailsScreen');
      } else {
        showError(results?.data?.message);
      }
    } catch (error: any) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Loader visible={loading} />

      <KeyboardAvoidingView
        behavior={Platform.select({ ios: 'padding', android: undefined })}
        style={styles.body}
        keyboardVerticalOffset={100}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            contentContainerStyle={{
              flex: 1,
              paddingBottom: 40,
              justifyContent: 'center',
            }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.logoBody}>
              <Image
                source={require('../../assets/image/logo.png')}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>
            <TextField
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              keyboardType="email-address"
              iconName="email"
            />

            <PasswordField
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
            />

            <TouchableOpacity
              onPress={() => navigation.navigate('ForgotScreen')}
              style={styles.forgotButton}
            >
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
              <Text style={styles.loginText}>Login</Text>
            </TouchableOpacity>
            <View style={styles.registerContainer}>
              <Text style={styles.noAccountText}>Don't have an account?</Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('RegisterScreen')}
              >
                <Text style={styles.registerText}> Register</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
