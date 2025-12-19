import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  Text,
  ScrollView,
  TouchableOpacity,
  Keyboard,
} from 'react-native';
import * as colors from '../assets/css/Colors';
import {
  regular,
  bold,
  api_url,
  customer_check_phone,
} from '../config/Constants';
import PhoneInput from 'react-native-phone-input';
import { CommonActions, useNavigation } from '@react-navigation/native';
import axios from 'axios';
import { StatusBar } from '../components/StatusBar';
import CustomHeader from '../components/CustomHeader';
import COLORS from '../components/Colors';
import { showError } from '../utils/Message';
import Loader from '../components/Loader';

const CheckPhone = () => {
  const navigation = useNavigation();
  const phone_ref = useRef(null);
  const [loading, setLoading] = useState(false);
  const [validation, setValidation] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState(''); // State for phone input

  const terms_and_conditions = () => {
    navigation.navigate('TermsAndConditions');
  };

  const onPressFlag = () => {
    countryPicker.openModal();
  };

  const phone_reference = async () => {
    await setTimeout(() => {
      phone_ref.current.focus();
    }, 200);
  };

  const check_validation = async () => {
    Keyboard.dismiss();
    if (
      '+' + phone_ref.current.getCountryCode() ==
      phone_ref.current.getValue()
    ) {
      await setValidation(false);
      showError('Please enter your phone number');
    } else if (!phone_ref.current.isValidNumber()) {
      await setValidation(false);
      showError('Please enter valid phone number');
    } else {
      await setValidation(true);
      check_phone_number(phone_ref.current.getValue());
    }
  };

  const check_phone_number = async phone_with_code => {
    setLoading(true);
    await axios({
      method: 'post',
      url: api_url + customer_check_phone,
      data: { phone_with_code: phone_with_code },
    })
      .then(async response => {
        console.log('ffff', response);
        setLoading(false);
        if (response?.data?.result?.is_available == 1) {
          navigation.navigate('Password', { phone_with_code: phone_with_code });
        } else if (
          response.data.message ===
          'Your email is not verified. Please verify your email first.'
        ) {
          showError(response?.data?.message || 'something went wrong!');
        } else {
          let phone_number = phone_ref.current.getValue();
          phone_number = phone_number.replace(
            '+' + phone_ref.current.getCountryCode(),
            '',
          );
          navigation.navigate('Register', {
            phone_with_code_value: phone_with_code,
            phone_number_value: phone_number,
          });

          // navigation.navigate('Otp', {
          //   data: response.data.result.otp,
          //   type: 1,
          //   phone_with_code: phone_with_code,
          //   phone_number: phone_number,
          // });
        }
      })
      .catch(error => {
        setLoading(false);
        showError('Sorry something went wrong', error);
      });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar />
      <CustomHeader title="Login" onBackPress={() => navigation.goBack()} />
      <ScrollView
        style={{ padding: 20 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="always"
      >
        <View style={{ margin: 20 }} />
        {/* <TouchableOpacity style={{ borderColor:'grey',borderWidth:1, borderRadius:10, paddingVertical:5, width:'20%', left:280,justifyContent:'center', alignItems:'center' }}  onPress={() => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0, // First screen in the stack
        routes: [{ name: 'Home' }], // Replace with Home screen
      })
    );
  }}>
            <Text>Skip</Text>
          </TouchableOpacity> */}
        <Text
          style={{ fontSize: 20, color: colors.theme_fg_two, fontFamily: bold }}
        >
          Enter your phone number
        </Text>
        <View style={{ margin: 10 }} />
        <View style={styles.textFieldcontainer}>
          <PhoneInput
            ref={phone_ref}
            style={{ borderColor: COLORS.darkGray }}
            flagStyle={styles.flag_style}
            initialCountry="in"
            offset={10}
            textStyle={styles.country_text}
            textProps={{
              placeholder: 'Enter your phone number',
              borderColor: COLORS.darkGray,
              borderWidth: 1,
              placeholderTextColor: colors.grey,
            }}
          />
        </View>
        <View style={{ marginTop: '10%' }} />
        <TouchableOpacity onPress={check_validation} style={styles.button}>
          <Text
            style={{
              color: colors.theme_fg_three,
              fontFamily: bold,
              fontSize: 14,
            }}
          >
            Continue
          </Text>
        </TouchableOpacity>
        <View style={{ margin: 10 }} />
      </ScrollView>
      <Loader visible={loading} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  textFieldIcon: {
    padding: 5,
  },
  textField: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    height: 45,
    backgroundColor: colors.theme_bg_three,
  },
  button: {
    paddingTop: 10,
    paddingBottom: 10,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.theme_bg,
  },
  flag_style: {
    width: 38,
    height: 24,
  },
  country_text: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    height: 45,
    color: COLORS.dark,
    backgroundColor: colors.theme_bg_three,
  },
  textFieldcontainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    marginTop: 5,
    marginBottom: 5,
    height: 45,
  },
});

export default CheckPhone;
