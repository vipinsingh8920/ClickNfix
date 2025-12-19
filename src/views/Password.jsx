import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Keyboard,
} from 'react-native';
import * as colors from '../assets/css/Colors';
import Icon, { Icons } from '../components/Icons';
import {
  app_name,
  regular,
  bold,
  api_url,
  customer_login,
  customer_forget_password,
} from '../config/Constants';
import {
  useNavigation,
  useRoute,
  CommonActions,
} from '@react-navigation/native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  updateProfilePicture,
  updateProfileName,
} from '../actions/CurrentAddressActions';
import { connect } from 'react-redux';
import Loader from '../components/Loader';
import { StatusBar } from '../components/StatusBar';
import CustomHeader from '../components/CustomHeader';
import COLORS from '../components/Colors';
import { showError } from '../utils/Message';

const Password = props => {
  const navigation = useNavigation();
  const route = useRoute();
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState('false');
  const [phone_with_code_value, setPhoneWithCodeValue] = useState(
    route.params.phone_with_code,
  );
  const [validation, setValidation] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleBackButtonClick = () => {
    navigation.goBack();
  };

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible); // Toggle the visibility state
  };

  const login_validation = async () => {
    if (password == '') {
      showError('Please enter Password.');
      await setValidation(false);
    } else {
      await setValidation(true);
      login();
    }
  };

  const login = async () => {
    Keyboard.dismiss();
    setLoading(true);
    await axios({
      method: 'post',
      url: api_url + customer_login,
      data: {
        phone_with_code: phone_with_code_value,
        fcm_token: global.fcm_token,
        password: password,
      },
    })
      .then(async response => {
        console.log('login response...',response)
        setLoading(false);
        if (response.data.status == 1) {
          saveData(response.data);
        } else if (response.data.status == 0) {
          showError('Please enter correct Password');
        }
      })
      .catch(error => {
        setLoading(false);
        console.log(error);
        showError('Sorry something went wrong');
      });
  };

  const saveData = async data => {
    try {
      await AsyncStorage.setItem('id', `${data.result.id}`);
      await AsyncStorage.setItem('customer_name', `${data.result.name}`);
      await AsyncStorage.setItem('phone_number', `${data.result.phone_number}`);
      await AsyncStorage.setItem(
        'phone_with_code',
        `${data.result.phone_with_code}`,
      );
      await AsyncStorage.setItem('email', `${data.result.email}`);
      await AsyncStorage.setItem(
        'profile_picture',
        `${data.result.profile_image}`,
      );
      await AsyncStorage.setItem('auth_token', `${data.token}`);

      global.id = await `${data.result.id}`;
      global.customer_name = await `${data.result.name}`;
      global.phone_number = await `${data.result.phone_number}`;
      global.phone_with_code = await `${data.result.phone_with_code}`;
      global.email = await `${data.result.email}`;
      await props.updateProfilePicture(data.result.profile_image);
      await props.updateProfileName(data.result.name);

      await navigate();
    } catch (e) {
      showError(e);
    }
  };

  const navigate = async () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Home' }],
      }),
    );
  };

  const forgot_password = async () => {
    navigation.navigate('ForgotPass');
    // setLoading(true);
    // await axios({
    //   method: 'post',
    //   url: api_url + customer_forget_password,
    //   data: { phone_with_code: phone_with_code_value },
    // })
    //   .then(async response => {
    //     setLoading(false);
    //     if (response.data.status == 1) {
    //       navigation.navigate("CreatePassword", { id:response?.data?.result.id, from:"otp" })
    //       // navigation.navigate('Otp', {
    //       //   data: response.data.result.otp,
    //       //   type: 2,
    //       //   id: response.data.result.id,
    //       // });
    //     } else {
    //       showError(response.data.message);
    //     }
    //   })
    //   .catch(error => {
    //     setLoading(false);
    //     showError('Sorry something went wrong');
    //   });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Loader visible={loading} />
      <CustomHeader title="Password" onBackPress={() => navigation.goBack()} />
      <StatusBar />
      <ScrollView style={{ padding: 20 }} showsVerticalScrollIndicator={false}>
        <View>
          <View style={{ margin: 20 }} />
          <Text
            style={{
              fontSize: 20,
              color: colors.theme_fg_two,
              fontFamily: bold,
            }}
          >
            Welcome to {app_name}
          </Text>
          <View style={{ margin: 2 }} />
          <Text
            style={{ fontSize: 12, color: colors.grey, fontFamily: regular }}
          >
            Please enter your password to access your account
          </Text>
          <View style={{ margin: 10 }} />
          <View style={styles.textFieldcontainer}>
            <Icon
              type={Icons.Ionicons}
              name="lock-closed-outline"
              color={colors.theme_fg_two}
              style={[styles.textFieldIcon, { fontSize: 26, marginRight: 10 }]}
            />
            <TextInput
              style={styles.textField}
              placeholder="Enter your password"
              placeholderTextColor={COLORS.darkGray}
              underlineColorAndroid="transparent"
              secureTextEntry={!isPasswordVisible}
              onChangeText={text => setPassword(text)}
            />
            <TouchableOpacity
              onPress={togglePasswordVisibility}
              style={styles.eyeIconContainer}
            >
              <Icon
                type={Icons.Ionicons}
                name={isPasswordVisible ? 'eye-off' : 'eye'}
                color={colors.theme_fg_two}
                style={{ fontSize: 25, marginLeft: 10 }}
              />
            </TouchableOpacity>
          </View>
          <View style={{ margin: 20 }} />
          <TouchableOpacity onPress={login_validation} style={styles.button}>
            <Text
              style={{
                color: colors.theme_fg_three,
                fontFamily: bold,
                fontSize: 14,
              }}
            >
              Submit
            </Text>
          </TouchableOpacity>
          <View style={{ margin: 10 }} />
          <TouchableOpacity onPress={forgot_password}>
            <Text
              style={{
                color: colors.theme_fg,
                fontFamily: regular,
                alignSelf: 'center',
                fontSize: 12,
              }}
            >
              Forgot Password
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  eyeIconContainer: {
    position: 'absolute',
    right: 10,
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
  textFieldIcon: {
    position: 'absolute',
    left: 10,
    fontSize: 20,
    zIndex: 1,
  },
  textField: {
    flex: 1,
    paddingLeft: 45,
    borderRadius: 10,
    height: 45,
    color: COLORS.darkGray,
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
});

function mapStateToProps(state) {
  return {
    profile_picture: state.current_location.profile_picture,
    profile_name: state.current_location.profile_name,
  };
}

const mapDispatchToProps = dispatch => ({
  updateProfilePicture: data => dispatch(updateProfilePicture(data)),
  updateProfileName: data => dispatch(updateProfileName(data)),
});

export default connect(mapStateToProps, mapDispatchToProps)(Password);
