import Header from '../../components/Header';
import { useNavigation } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import {
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import PasswordField from '../../components/PasswordField';
import TextField from '../../components/TextField';
import colors from '../../constants/colors';
import styles from '../../constants/styles';
import { validateAll } from './useFormValidation';
import VectorIcon from '../../utils/VectorIcon';
import PlacesAutocompleteModal from '../../components/map/mapScreen';
import Loader from '../../components/Loader';
import { post } from '../../utils/network/Network';
import { showError, showSuccess } from '../../utils/Message';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
const RegisterScreen = () => {
  const navigation = useNavigation<any>();
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [enterpriseName, setEnterpriseName] = useState('');
  const [siretNumber, setSiretNumber] = useState('');
  const [location, setLocation] = useState({
    country: '',
    state: '',
    city: '',
    latitude: '',
    longitude: '',
  });
  const [modalVisible, setModalVisible] = useState(false);
  const insets = useSafeAreaInsets();
  const handleLocationConfirm = (locationDetails: any) => {
    setLocation({
      country: locationDetails.country,
      state: locationDetails.state,
      city: locationDetails.city,
      latitude: locationDetails.latitude,
      longitude: locationDetails.longitude,
    });
  };
  const handleGetLocation = async () => {
    setModalVisible(true);
  };

  const handleRegister = useCallback(async () => {
    const { valid, errors } = validateAll({
      name,
      email,
      mobile,
      password,
      confirmPassword,
      enterpriseName,
      siretNumber,
      location,
    });
    if (!valid) {
      const firstKey: any = Object.keys(errors)[0];
      showError(errors[firstKey]);
      return;
    }

    try {
      setLoading(true);
      const results: any = await post('auth/register', {
        name: name,
        email: email,
        password: password,
        password_confirmation: confirmPassword,
        mobile: mobile,
        enterprise_name: enterpriseName,
        siret_number: siretNumber,
        country: location.country,
        state: location.state,
        city: location.city,
        latitude: `${location.latitude}`,
        longitude: `${location.longitude}`,
      });
      setLoading(false);
      if (results?.data?.success) {
        //showSuccess(results?.data?.message);
        showSuccess(
          'Registration successful! Please check your email and verify your account to continue.',
        );
        navigation.reset({
          index: 0,
          routes: [{ name: 'LoginScreen' }],
        });
      } else {
        showError(results?.data?.message);
      }
    } catch (error) {
      setLoading(false);
      if (error.response && error.response.status === 422) {
        showError(error?.response?.data?.errors);
      }
    }
  }, [
    name,
    email,
    mobile,
    password,
    confirmPassword,
    enterpriseName,
    siretNumber,
    location,
  ]);

  return (
    <SafeAreaView
      style={[
        styles.container,
        { marginBottom: insets.bottom, paddingTop: insets.top },
      ]}
    >
      <Header title="Register" />
      <Loader visible={loading} />
      <KeyboardAvoidingView
        behavior={Platform.select({ ios: 'padding', android: undefined })}
        style={styles.body}
        keyboardVerticalOffset={100}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            contentContainerStyle={{ paddingBottom: 40 }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <TextField
              label="Enterprise Name"
              value={enterpriseName}
              onChangeText={text => setEnterpriseName(text)}
              placeholder="Enter enterprise name"
              iconName="building" // or appropriate icon
              iconType="FontAwesome"
            />

            <TextField
              label="SIRET Number"
              value={siretNumber}
              onChangeText={text => setSiretNumber(text)}
              placeholder="Enter SIRET number"
              iconName="id-card" // or similar
              iconType="FontAwesome"
              keyboardType="numeric"
            />

            <TextField
              label="Full Name"
              value={name}
              onChangeText={text => setName(text)}
              placeholder="Enter your full name"
              iconName="user"
              iconType="FontAwesome"
            />

            <TextField
              label="Email Address"
              value={email}
              onChangeText={text => setEmail(text)}
              placeholder="Enter your email"
              iconName="email"
              keyboardType="email-address"
            />

            <TextField
              label="Mobile Number"
              value={mobile}
              onChangeText={text => setMobile(text)}
              placeholder="Enter mobile number"
              iconName="phone"
              keyboardType="numeric"
            />

            <PasswordField
              label="Password"
              value={password}
              onChangeText={text => setPassword(text)}
              placeholder="Create password"
            />

            <PasswordField
              label="Confirm Password"
              value={confirmPassword}
              onChangeText={text => setConfirmPassword(text)}
              placeholder="Re-enter password"
            />

            <PlacesAutocompleteModal
              visible={modalVisible}
              onClose={() => setModalVisible(false)}
              onLocationConfirm={handleLocationConfirm}
            />
            <TouchableOpacity
              style={styles.captureLocationButton}
              onPress={handleGetLocation}
            >
              <VectorIcon
                set="material"
                name="gps-fixed"
                size={22}
                color={colors.primary}
              />
              <Text style={styles.captureLocationText}>
                Capture Current Location
              </Text>
            </TouchableOpacity>

            {location.country ? (
              <View style={{ marginTop: 20 }}>
                <TextField
                  label="Latitude"
                  value={`${location.latitude}`}
                  editable="yes"
                  placeholder="Latitude"
                  iconName="my-location"
                  iconType="material"
                  inputStyle={{ color: colors.secondary }}
                />
                <TextField
                  label="Longitude"
                  value={`${location.longitude}`}
                  editable="yes"
                  placeholder="Longitude"
                  iconName="my-location"
                  iconType="material"
                  inputStyle={{ color: colors.secondary }}
                />
                <TextField
                  label="Country"
                  value={location.country}
                  editable="yes"
                  placeholder="Enter country"
                  iconName="public"
                  iconType="material"
                  inputStyle={{ color: colors.secondary }}
                />
                <TextField
                  label="State"
                  value={location.state}
                  editable="yes"
                  placeholder="Enter State"
                  iconName="flag"
                  iconType="material"
                  inputStyle={{ color: colors.secondary }}
                />
                <TextField
                  label="City"
                  value={location.city}
                  editable="no"
                  placeholder="Enter your city"
                  iconName="location-city"
                  iconType="material"
                  inputStyle={{ color: colors.secondary }}
                />
              </View>
            ) : null}

            <TouchableOpacity
              style={[styles.loginButton, { marginTop: 30 }]}
              onPress={handleRegister}
            >
              <Text style={styles.loginText}>Register</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{ marginTop: 7, alignSelf: 'center' }}
              onPress={() => navigation.navigate('LoginScreen')}
            >
              <Text style={styles.bottomText}>
                Already have an account?{' '}
                <Text style={{ color: colors.primary }}>Login</Text>
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default RegisterScreen;

const locationStyle = {
  info: {
    fontSize: 15,
    color: colors.secondary,
    marginBottom: 4,
  },
};
