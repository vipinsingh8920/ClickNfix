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
  regular,
  bold,
  api_url,
  customer_reset_password,
} from '../config/Constants';
import {
  useNavigation,
  useRoute,
  CommonActions,
} from '@react-navigation/native';
import axios from 'axios';
import { StatusBar } from '../components/StatusBar';
import CustomHeader from '../components/CustomHeader';
import { showError, showSuccess } from '../utils/Message';
import { validatePassword } from '../utils/Validators';
import COLORS from '../components/Colors';

const CreatePassword = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const [id, setid] = useState(route.params.id);
  const [password, setPassword] = useState('');
  const [confirm_password, setConfirmPassword] = useState('');
  const [validation, setValidation] = useState(false);
  const [loading, setLoading] = useState('false');
  const [from_screen, setFromScreen] = useState(route.params.from);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleBackButtonClick = () => {
    navigation.goBack();
  };

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible); // Toggle the visibility state
  };

  // const reset_validation = async () => {
  //   if (password == '') {
  //     showError('Please enter Password.');
  //     await setValidation(false);
  //   } else if (confirm_password == '') {
  //     showError('Please enter confirm Password.');
  //     await setValidation(false);
  //   } else if (password != confirm_password) {
  //     showError('Password mismatch.');
  //     await setValidation(false);
  //   } else {
  //     await setValidation(true);
  //     reset_password();
  //   }
  // };

  const reset_validation = async () => {
    if (!password) {
      showError('Please enter Password.');
      await setValidation(false);
      return;
    }

    if (!confirm_password) {
      showError('Please enter Confirm Password.');
      await setValidation(false);
      return;
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
      showError(passwordError);
      await setValidation(false);
      return;
    }

    if (password !== confirm_password) {
      showError('Password mismatch.');
      await setValidation(false);
      return;
    }

    await setValidation(true);
    reset_password();
  };

  const reset_password = async () => {
    Keyboard.dismiss();
    setLoading(true);
    await axios({
      method: 'post',
      url: api_url + customer_reset_password,
      data: { id: id, password: password },
    })
      .then(async response => {
        setLoading(false);
        console.log('object',response)
        if (response?.data?.status == 1) {
          showSuccess('Password reset successfully!')
          navigate();
        } else {
          showError(response.data.message);
        }
      })
      .catch(error => {
        setLoading(false);
        showError('Sorry something went wrong');
      });
  };

  const navigate = async () => {
    if (from_screen == 'otp') {
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: 'CheckPhone' }],
        }),
      );
    } else if (from_screen == 'profile') {
      handleBackButtonClick();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar />
      <CustomHeader
        title="Change Password"
        onBackPress={() => navigation.goBack()}
      />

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
            Change Password
          </Text>
          <View style={{ margin: 2 }} />
          <Text
            style={{ fontSize: 12, color: colors.grey, fontFamily: regular }}
          >
            Enter your new password for login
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
              placeholder="Password"
              underlineColorAndroid="transparent"
              secureTextEntry={!isPasswordVisible}
              onChangeText={text => setPassword(text)}
              placeholderTextColor={COLORS.darkGray}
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
          <View style={{ margin: 5 }} />
          <View style={styles.textFieldcontainer}>
            <Icon
              type={Icons.Ionicons}
              name="lock-closed-outline"
              color={colors.theme_fg_two}
              style={[styles.textFieldIcon, { fontSize: 26, marginRight: 10 }]}
            />

            <TextInput
              style={styles.textField}
              placeholder="Confirm Password"
              underlineColorAndroid="transparent"
              secureTextEntry={!isPasswordVisible}
              onChangeText={text => setConfirmPassword(text)}
              placeholderTextColor={COLORS.darkGray}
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
          <TouchableOpacity onPress={reset_validation} style={styles.button}>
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
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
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

  eyeIconContainer: {
    position: 'absolute',
    right: 10,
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
    backgroundColor: colors.theme_bg_three,
    color:COLORS.darkGray
  },
  button: {
    padding: 10,
    height: 45,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.theme_bg,
  },
});

export default CreatePassword;
