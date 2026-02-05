// import React, { useState, useRef } from 'react';
// import {
//   StyleSheet,
//   View,
//   SafeAreaView,
//   Text,
//   ScrollView,
//   TouchableOpacity,
//   Keyboard,
// } from 'react-native';
// import * as colors from '../assets/css/Colors';
// import {
//   regular,
//   bold,
//   api_url,
//   customer_check_phone,
// } from '../config/Constants';
// import PhoneInput from 'react-native-phone-input';
// import { CommonActions, useNavigation } from '@react-navigation/native';
// import axios from 'axios';
// import { StatusBar } from '../components/StatusBar';
// import CustomHeader from '../components/CustomHeader';
// import COLORS from '../components/Colors';
// import { showError } from '../utils/Message';
// import Loader from '../components/Loader';

// const CheckPhone = () => {
//   const navigation = useNavigation();
//   const phone_ref = useRef(null);
//   const [loading, setLoading] = useState(false);
//   const [validation, setValidation] = useState(false);
//   const [phoneNumber, setPhoneNumber] = useState(''); // State for phone input

//   const terms_and_conditions = () => {
//     navigation.navigate('TermsAndConditions');
//   };

//   const onPressFlag = () => {
//     countryPicker.openModal();
//   };

//   const phone_reference = async () => {
//     await setTimeout(() => {
//       phone_ref.current.focus();
//     }, 200);
//   };

//   const check_validation = async () => {
//     Keyboard.dismiss();
//     if (
//       '+' + phone_ref.current.getCountryCode() ==
//       phone_ref.current.getValue()
//     ) {
//       await setValidation(false);
//       showError('Please enter your phone number');
//     } else if (!phone_ref.current.isValidNumber()) {
//       await setValidation(false);
//       showError('Please enter valid phone number');
//     } else {
//       await setValidation(true);
//       check_phone_number(phone_ref.current.getValue());
//     }
//   };

//   const check_phone_number = async phone_with_code => {
//     setLoading(true);
//     await axios({
//       method: 'post',
//       url: api_url + customer_check_phone,
//       data: { phone_with_code: phone_with_code },
//     })
//       .then(async response => {
//         setLoading(false);
//         if (response?.data?.result?.is_available == 1) {
//           navigation.navigate('Password', { phone_with_code: phone_with_code });
//         } else if (
//           response.data.message ===
//           'Your email is not verified. Please verify your email first.'
//         ) {
//           showError(response?.data?.message || 'something went wrong!');
//         } else {
//           let phone_number = phone_ref.current.getValue();
//           phone_number = phone_number.replace(
//             '+' + phone_ref.current.getCountryCode(),
//             '',
//           );
//           navigation.navigate('Register', {
//             phone_with_code_value: phone_with_code,
//             phone_number_value: phone_number,
//           });

//           // navigation.navigate('Otp', {
//           //   data: response.data.result.otp,
//           //   type: 1,
//           //   phone_with_code: phone_with_code,
//           //   phone_number: phone_number,
//           // });
//         }
//       })
//       .catch(error => {
//         setLoading(false);
//         showError('Sorry something went wrong', error);
//       });
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar />
//       <CustomHeader title="Login" onBackPress={() => navigation.goBack()} />
//       <ScrollView
//         style={{ padding: 20 }}
//         showsVerticalScrollIndicator={false}
//         keyboardShouldPersistTaps="always"
//       >
//         <View style={{ margin: 20 }} />
//         {/* <TouchableOpacity style={{ borderColor:'grey',borderWidth:1, borderRadius:10, paddingVertical:5, width:'20%', left:280,justifyContent:'center', alignItems:'center' }}  onPress={() => {
//     navigation.dispatch(
//       CommonActions.reset({
//         index: 0, // First screen in the stack
//         routes: [{ name: 'Home' }], // Replace with Home screen
//       })
//     );
//   }}>
//             <Text>Skip</Text>
//           </TouchableOpacity> */}
//         <Text
//           style={{ fontSize: 20, color: colors.theme_fg_two, fontFamily: bold }}
//         >
//           Enter your phone number
//         </Text>
//         <View style={{ margin: 10 }} />
//         <View style={styles.textFieldcontainer}>
//           <PhoneInput
//             ref={phone_ref}
//             style={{ borderColor: COLORS.darkGray }}
//             flagStyle={styles.flag_style}
//             initialCountry="in"
//             offset={10}
//             textStyle={styles.country_text}
//             textProps={{
//               placeholder: 'Enter your phone number',
//               borderColor: COLORS.darkGray,
//               borderWidth: 1,
//               placeholderTextColor: colors.grey,
//             }}
//           />
//         </View>
//         <View style={styles.registerContainer}>
//           <Text style={styles.registerText}>Don’t have an account? </Text>
//           <TouchableOpacity onPress={() => navigation.navigate('Register')}>
//             <Text style={styles.registerLink}>Register</Text>
//           </TouchableOpacity>
//         </View>

//         <View style={{ marginTop: '10%' }} />
//         <TouchableOpacity onPress={check_validation} style={styles.button}>
//           <Text
//             style={{
//               color: colors.theme_fg_three,
//               fontFamily: bold,
//               fontSize: 14,
//             }}
//           >
//             Continue
//           </Text>
//         </TouchableOpacity>
//         <View style={{ margin: 10 }} />
//       </ScrollView>
//       <Loader visible={loading} />
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: COLORS.white,
//   },
//   textFieldIcon: {
//     padding: 5,
//   },
//   textField: {
//     flex: 1,
//     padding: 12,
//     borderRadius: 10,
//     height: 45,
//     backgroundColor: colors.theme_bg_three,
//   },
//   button: {
//     paddingTop: 10,
//     paddingBottom: 10,
//     borderRadius: 10,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: colors.theme_bg,
//   },
//   flag_style: {
//     width: 38,
//     height: 24,
//   },
//   country_text: {
//     flex: 1,
//     padding: 12,
//     borderRadius: 10,
//     height: 45,
//     color: COLORS.dark,
//     backgroundColor: colors.theme_bg_three,
//   },
//   textFieldcontainer: {
//     flex: 1,
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderRadius: 10,
//     marginTop: 5,
//     marginBottom: 5,
//     height: 45,
//   },
//   registerContainer: {
//     flexDirection: 'row',
//     justifyContent: 'flex-end',
//     marginTop: 5,
//   },

//   registerText: {
//     fontSize: 14,
//     color: colors.grey,
//     fontFamily: regular,
//   },

//   registerLink: {
//     fontSize: 14,
//     color: colors.theme_fg,
//     fontFamily: bold,
//   },
// });

// export default CheckPhone;
import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  Text,
  ScrollView,
  TouchableOpacity,
  Keyboard,
  TextInput,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import * as colors from '../assets/css/Colors';
import { regular, bold } from '../config/Constants';
import { useNavigation } from '@react-navigation/native';
import { StatusBar } from '../components/StatusBar';
import CustomHeader from '../components/CustomHeader';
import COLORS from '../components/Colors';
import { showError } from '../utils/Message';
import Loader from '../components/Loader';
import Icon from 'react-native-vector-icons/Ionicons';
import CustomBtn from '../components/CustomBtn';

const Login = () => {
  const navigation = useNavigation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secure, setSecure] = useState(true);
  const [loading, setLoading] = useState(false);
  const [focusedInput, setFocusedInput] = useState(null);

  const validateLogin = () => {
    Keyboard.dismiss();

    if (!email) {
      showError('Please enter email');
      return;
    }

    if (!password) {
      showError('Please enter password');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('Home');
    }, 1500);
  };

  return (
    <LinearGradient colors={['#F9FAFF', '#FFFFFF']} style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        <StatusBar />
        <CustomHeader title="Login" onBackPress={() => navigation.goBack()} />

        <ScrollView
          style={{ padding: 20 }}
          keyboardShouldPersistTaps="always"
          showsVerticalScrollIndicator={false}
        >
          <Loader visible={loading} />

          {/* LOGO */}
          <View style={styles.logoContainer}>
            <View style={styles.logo}>
              <Image
                source={require('../assets/img/logo.png')}
                style={styles.img}
                resizeMode="contain"
              />
            </View>

            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>
              Login to continue your wellness journey
            </Text>
          </View>

          {/* FORM CARD */}
          <View style={styles.formCard}>
            {/* EMAIL */}
            <View
              style={[
                styles.inputContainer,
                focusedInput === 'email' && { borderColor: colors.theme_bg },
              ]}
            >
              <Icon name="mail-outline" size={20} color={COLORS.darkGray} />
              <TextInput
                placeholder="Email address"
                placeholderTextColor={colors.grey}
                style={styles.input}
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
                onFocus={() => setFocusedInput('email')}
                onBlur={() => setFocusedInput(null)}
              />
            </View>

            {/* PASSWORD */}
            <View
              style={[
                styles.inputContainer,
                focusedInput === 'password' && {
                  borderColor: colors.theme_bg,
                },
              ]}
            >
              <Icon
                name="lock-closed-outline"
                size={20}
                color={COLORS.darkGray}
              />
              <TextInput
                placeholder="Password"
                placeholderTextColor={colors.grey}
                style={styles.input}
                secureTextEntry={secure}
                value={password}
                onChangeText={setPassword}
                onFocus={() => setFocusedInput('password')}
                onBlur={() => setFocusedInput(null)}
              />
              <TouchableOpacity onPress={() => setSecure(!secure)}>
                <Icon
                  name={secure ? 'eye-off-outline' : 'eye-outline'}
                  size={20}
                  color={COLORS.darkGray}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* REGISTER LINK */}
          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>Don’t have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={styles.registerLink}>Register</Text>
            </TouchableOpacity>
          </View>

          {/* LOGIN BUTTON */}
          <CustomBtn onPress={validateLogin} title="Login" />
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  logoContainer: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
  },

  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 2,
  },

  img: {
    width: 100,
    height: 100,
  },

  title: {
    fontSize: 22,
    fontFamily: bold,
    color: COLORS.dark,
    marginTop: 15,
  },

  subtitle: {
    fontSize: 14,
    fontFamily: regular,
    color: colors.grey,
    marginTop: 4,
    textAlign: 'center',
  },

  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 3,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 14,
    paddingHorizontal: 16,
    marginTop: 18,
    height: 56,

    borderWidth: 1,
    borderColor: '#E8EAF0',

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    fontFamily: regular,
    color: COLORS.dark,
  },

  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
    marginBottom: 10,
  },

  registerText: {
    fontSize: 14,
    color: colors.grey,
    fontFamily: regular,
  },

  registerLink: {
    fontSize: 14,
    color: colors.theme_fg,
    fontFamily: bold,
  },
});
