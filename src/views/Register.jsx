// import React, { useState, useRef, useEffect } from 'react';
// import {
//   StyleSheet,
//   View,
//   SafeAreaView,
//   Text,
//   ScrollView,
//   TouchableOpacity,
//   TextInput,
//   Keyboard,
//   FlatList,
// } from 'react-native';
// import * as colors from '../assets/css/Colors';
// import Icon, { Icons } from '../components/Icons';
// import {
//   bold,
//   api_url,
//   customer_registration,
//   regular,
//   customer_privacy_policy,
//   terms_and_conditions,
// } from '../config/Constants';
// import {
//   useNavigation,
//   useRoute,
//   CommonActions,
// } from '@react-navigation/native';
// import Loader from '../components/Loader';
// import axios from 'axios';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import {
//   updateProfilePicture,
//   updateProfileName,
// } from '../actions/CurrentAddressActions';
// import { connect } from 'react-redux';
// import Modal from 'react-native-modal';
// import { StatusBar } from '../components/StatusBar';
// import CustomHeader from '../components/CustomHeader';
// import { isEmpty, isValidEmail, validatePassword } from '../utils/Validators';
// import { showError } from '../utils/Message';
// import { WebView } from 'react-native-webview';
// import { responsiveFontSize } from 'react-native-responsive-dimensions';

// const Register = props => {
//   const navigation = useNavigation();
//   const route = useRoute();
//   const phone_ref = useRef(null);
//   const [loading, setLoading] = useState(false);
//   const [validation, setValidation] = useState(false);
//   const [customer_name, setCustomerName] = useState('');
//   const [phone_with_code_value, setPhoneWithCodeValue] = useState(
//     route?.params?.phone_with_code_value,
//   );
//   const [phone_number_value, setPhoneNumber] = useState(
//     route?.params?.phone_number_value,
//   );
//   const [password, setPassword] = useState('');
//   const [email, setEmail] = useState('');
//   const [isTermsModalVisible, setIsTermsModalVisible] = useState(false);
//   const [isPrivacyPolicyModalVisible, setIsPrivacyPolicyModalVisible] =
//     useState(false);
//   const [privacy_result, setPrivacyResult] = useState([]);
//   const [termsandconditions, setTermsAndConditions] = useState([]);
//   const [isPasswordVisible, setIsPasswordVisible] = useState(false);

//   const handleBackButtonClick = () => {
//     navigation.goBack();
//   };

//   const togglePasswordVisibility = () => {
//     setIsPasswordVisible(!isPasswordVisible); // Toggle the visibility state
//   };

//   useEffect(() => {
//     get_privacy();
//     get_terms_and_conditions();
//   }, []);

//   const phone_reference = () => {
//     setTimeout(() => {
//       phone_ref.current.focus();
//     }, 200);
//   };

//   const check_validation = async () => {
//     if (isEmpty(customer_name) || isEmpty(password) || isEmpty(email)) {
//       await setValidation(false);
//       showError('Please fill all the details.');
//       return;
//     }

//     if (!isValidEmail(email)) {
//       await setValidation(false);
//       showError('Please enter a valid email address.');
//       return;
//     }

//     const passwordError = validatePassword(password);
//     if (passwordError) {
//       await setValidation(false);
//       showError(passwordError);
//       return;
//     }
//     await setValidation(true);
//     register();
//   };

//   const register = async () => {
//     Keyboard.dismiss();
//     setLoading(true);
//     await axios({
//       method: 'post',
//       url: api_url + customer_registration,
//       data: {
//         name: customer_name,
//         phone_with_code: phone_with_code_value,
//         phone_number: phone_number_value,
//         password: password,
//         fcm_token: global.fcm_token,
//         email: email,
//       },
//     })
//       .then(async response => {
//         setLoading(false);
//         if (response.data.status == 0) {
//           showError(response.data.message);
//         } else {
//           saveData(response.data);
//         }
//       })
//       .catch(error => {
//         setLoading(false);
//         showError('Sorry something went wrong');
//       });
//   };

//   const saveData = async data => {
//     try {
//       await AsyncStorage.setItem('id', `${data.result.id}`);
//       await AsyncStorage.setItem('customer_name', `${data.result.name}`);
//       await AsyncStorage.setItem('phone_number', `${data.result.phone_number}`);
//       await AsyncStorage.setItem(
//         'phone_with_code',
//         `${data.result.phone_with_code}`,
//       );
//       await AsyncStorage.setItem('email', `${data.result.email}`);
//       await AsyncStorage.setItem(
//         'profile_picture',
//         `${data.result.profile_image}`,
//       );

//       global.id = await `${data.result.id}`;
//       global.customer_name = await `${data.result.name}`;
//       global.phone_number = await `${data.result.phone_number}`;
//       global.phone_with_code = await `${data.result.phone_with_code}`;
//       global.email = await `${data.result.email}`;
//       await props.updateProfilePicture(data.result.profile_image);
//       await props.updateProfileName(data.result.name);

//       await navigate();
//     } catch (e) {
//       showError(e);
//     }
//   };

//   const navigate = async () => {
//     navigation.dispatch(
//       CommonActions.reset({
//         index: 0,
//         routes: [{ name: 'Home' }],
//       }),
//     );
//   };

//   const terms_toggleModal = () => {
//     setIsTermsModalVisible(true);
//   };

//   const privacy_policy_toggleModal = () => {
//     setIsPrivacyPolicyModalVisible(true);
//   };

//   const terms_open_dialog = () => {
//     setIsTermsModalVisible(false);
//   };

//   const privacy_policy_open_dialog = () => {
//     setIsPrivacyPolicyModalVisible(false);
//   };

//   const get_privacy = async () => {
//     setLoading(true);
//     axios({
//       method: 'post',
//       url: api_url + customer_privacy_policy,
//       data: { user_type: 1 },
//     })
//       .then(async response => {
//         setLoading(false);
//         setPrivacyResult(response.data.result);
//       })
//       .catch(error => {
//         setLoading(false);
//         showError('Sorry something went wrong');
//       });
//   };

//   const get_terms_and_conditions = async () => {
//     setLoading(true);
//     axios({
//       method: 'post',
//       url: api_url + terms_and_conditions,
//       data: { user_type: 1 },
//     })
//       .then(async response => {
//         setLoading(false);
//         console.log(response.data.result)
//         setTermsAndConditions(response.data.result);
//       })
//       .catch(error => {
//         setLoading(false);
//         showError('Sorry something went wrong');
//       });
//   };

//   const RenderItem = ({ item }) => {
//     const htmlContent = `
//     <!DOCTYPE html>
//     <html>
//       <head>
//         <meta name="viewport" content="width=device-width, initial-scale=1.0">
//       </head>
//       <body>
// ${termsandconditions[0]?.description}
//       </body>
//     </html>
//   `;
//     return(<WebView
//             source={{html:htmlContent }}
//             style={{flex:1}}
//             originWhitelist={['*']}
//             startInLoadingState
//           />)
//   };

//   const Privacy_policy_renderItem = () => {
//     const htmlContent = `
//     <!DOCTYPE html>
//     <html>
//       <head>
//         <meta name="viewport" content="width=device-width, initial-scale=1.0">
//       </head>
//       <body>
// ${privacy_result[0]?.description}
//       </body>
//     </html>
//   `;
//     return(<WebView
//             source={{html:htmlContent }}
//             style={{flex:1}}
//             originWhitelist={['*']}
//             startInLoadingState
//           />)
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar />
//       <CustomHeader title="Register" onBackPress={() => navigation.goBack()} />
//       <ScrollView
//         style={{ padding: 20 }}
//         showsVerticalScrollIndicator={false}
//         keyboardShouldPersistTaps="always"
//       >
//         <Loader visible={loading} />
//         <View style={{ margin: 20 }} />
//         <Text
//           style={{ fontSize: 20, color: colors.theme_fg_two, fontFamily: bold }}
//         >
//           Register
//         </Text>
//         <View style={{ margin: 10 }} />
//         <View>
//           <View style={styles.textFieldcontainer}>
//             <Icon
//               type={Icons.Ionicons}
//               name="person-outline"
//               color={colors.theme_fg_two}
//               style={[styles.textFieldIcon, { fontSize: 25, marginRight: 10 }]}
//             />
//             <TextInput
//               style={styles.textField}
//               placeholder="Customer Name"
//               placeholderTextColor={colors.grey}
//               underlineColorAndroid="transparent"
//               onChangeText={text => setCustomerName(text)}
//             />
//           </View>
//           <View style={{ margin: 10 }} />
//           <View style={styles.phoneFieldcontainer}>
//             <Icon
//               type={Icons.Ionicons}
//               name="mail-outline"
//               color={colors.theme_fg_two}
//               style={[styles.textFieldIcon, { fontSize: 25, marginRight: 10 }]}
//             />
//             <TextInput
//               style={styles.textField}
//               placeholder="Email"
//               placeholderTextColor={colors.grey}
//               underlineColorAndroid="transparent"
//               onChangeText={text => setEmail(text)}
//             />
//           </View>
//           <View style={{ margin: 10 }} />
//           <View style={styles.passwordFieldcontainer}>
//             <Icon
//               type={Icons.Ionicons}
//               name="lock-closed-outline"
//               color={colors.theme_fg_two}
//               style={[styles.textFieldIcon, { fontSize: 26, marginRight: 10 }]}
//             />
//             <TextInput
//               style={styles.textField}
//               placeholder="Password"
//               placeholderTextColor={colors.grey}
//               underlineColorAndroid="transparent"
//               secureTextEntry={!isPasswordVisible}
//               onChangeText={text => setPassword(text)}
//             />
//             <TouchableOpacity
//               onPress={togglePasswordVisibility}
//               style={styles.eyeIconContainer}
//             >
//               <Icon
//                 type={Icons.Ionicons}
//                 name={isPasswordVisible ? 'eye-off' : 'eye'}
//                 color={colors.theme_fg_two}
//                 style={{ fontSize: 25, marginLeft: 10 }}
//               />
//             </TouchableOpacity>
//           </View>
//           <View style={{ margin: 10 }} />
//           <View style={{ marginTop: '10%' }} />
//           <View style={{ justifyContent: 'center', alignItems: 'center' }}>
//             <Text
//               style={{
//                 fontFamily: regular,
//                 color: colors.theme_fg_two,
//                 fontSize: responsiveFontSize(1.5),
//               }}
//             >
//               By clicking the Sign Up I agree that I have read and accepted the{' '}
//             </Text>
//             <View
//               style={{
//                 flexDirection: 'row',
//                 justifyContent: 'center',
//                 marginTop: 3,
//               }}
//             >
//               <Text
//                 onPress={terms_toggleModal}
//                 style={{
//                   fontFamily: bold,
//                   color: 'blue',
//                   fontSize: responsiveFontSize(1.7),
//                   textAlign: 'center',
//                 }}
//               >
//                 Terms of Use
//               </Text>
//               <Text>{` `}</Text>
//               <Text
//                 onPress={privacy_policy_toggleModal}
//                 style={{
//                   fontFamily: bold,
//                   color: 'blue',
//                   fontSize: responsiveFontSize(1.7),
//                   textAlign: 'center',
//                 }}
//               >
//                 , {` `} Privacy Policy
//               </Text>
//             </View>
//           </View>
//           <View style={{ marginTop: '10%' }} />
//           <TouchableOpacity onPress={check_validation} style={styles.button}>
//             <Text
//               style={{
//                 color: colors.theme_fg_three,
//                 fontFamily: bold,
//                 fontSize: 14,
//               }}
//             >
//               Sign Up
//             </Text>
//           </TouchableOpacity>
//         </View>
//       </ScrollView>
//       <Modal
//         isVisible={isTermsModalVisible}
//         onBackButtonPress={terms_toggleModal}
//         style={{ backgroundColor: colors.theme_bg_three }}
//       >

//           <View style={{ flex: 1 }}>
//           <RenderItem/>

//             <View style={{ margin: 10 }} />
//             <TouchableOpacity
//               activeOpacity={1}
//               onPress={terms_open_dialog.bind(this)}
//               style={{
//                 width: 150,
//                 backgroundColor: colors.green,
//                 alignItems: 'center',
//                 justifyContent: 'center',
//                 borderRadius: 5,
//                 height: 40,
//                 alignSelf: 'center',
//               }}
//             >
//               <Text
//                 style={{
//                   fontFamily: bold,
//                   fontSize: 15,
//                   color: colors.theme_fg_three,
//                 }}
//               >
//                 Okay
//               </Text>
//             </TouchableOpacity>
//           </View>
//           <View style={{ margin: 10 }} />

//       </Modal>

//       <Modal
//         isVisible={isPrivacyPolicyModalVisible}
//         onBackButtonPress={privacy_policy_toggleModal}
//         style={{ backgroundColor: colors.theme_bg_three }}
//       >

//           <View style={{ flex: 1 }}>

//           <Privacy_policy_renderItem/>

//             <View style={{ margin: 10 }} />
//             <TouchableOpacity
//               activeOpacity={1}
//               onPress={privacy_policy_open_dialog.bind(this)}
//               style={{
//                 width: 150,
//                 backgroundColor: colors.green,
//                 alignItems: 'center',
//                 justifyContent: 'center',
//                 borderRadius: 5,
//                 height: 40,
//                 alignSelf: 'center',
//               }}
//             >
//               <Text
//                 style={{
//                   fontFamily: bold,
//                   fontSize: 15,
//                   color: colors.theme_fg_three,
//                 }}
//               >
//                 Okay
//               </Text>
//             </TouchableOpacity>
//           </View>
//           <View style={{ margin: 10 }} />

//       </Modal>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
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
//   textFieldIcon: {
//     position: 'absolute',
//     left: 10,
//     fontSize: 20,
//     zIndex: 1,
//   },
//   textField: {
//     flex: 1,
//     paddingLeft: 45,
//     borderRadius: 10,
//     height: 45,
//     backgroundColor: colors.theme_bg_three,
//     fontSize: 14,
//     color: colors.theme_fg_two,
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
//   phoneFieldcontainer: {
//     flex: 1,
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderRadius: 10,
//     marginTop: 5,
//     marginBottom: 5,
//     height: 45,
//   },

//   passwordFieldcontainer: {
//     flex: 1,
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderRadius: 10,
//     marginTop: 5,
//     marginBottom: 5,
//     height: 45,
//   },

//   eyeIconContainer: {
//     position: 'absolute',
//     right: 10,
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
//     backgroundColor: colors.theme_bg_three,
//     color: colors.theme_fg_two,
//     fontSize: 14,
//   },
// });

// function mapStateToProps(state) {
//   return {
//     profile_picture: state.current_location.profile_picture,
//     profile_name: state.current_location.profile_name,
//   };
// }

// const mapDispatchToProps = dispatch => ({
//   updateProfilePicture: data => dispatch(updateProfilePicture(data)),
//   updateProfileName: data => dispatch(updateProfileName(data)),
// });

// export default connect(mapStateToProps, mapDispatchToProps)(Register);



import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Keyboard,
  FlatList,
  Image,
} from 'react-native';
import * as colors from '../assets/css/Colors';
import Icon, { Icons } from '../components/Icons';
import {
  bold,
  api_url,
  customer_registration,
  regular,
  customer_privacy_policy,
  terms_and_conditions,
} from '../config/Constants';
import {
  useNavigation,
  useRoute,
  CommonActions,
} from '@react-navigation/native';
import Loader from '../components/Loader';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  updateProfilePicture,
  updateProfileName,
} from '../actions/CurrentAddressActions';
import { connect } from 'react-redux';
import Modal from 'react-native-modal';
import { StatusBar } from '../components/StatusBar';
import CustomHeader from '../components/CustomHeader';
import { isEmpty, isValidEmail, validatePassword } from '../utils/Validators';
import { showError } from '../utils/Message';
import { WebView } from 'react-native-webview';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import COLORS from '../components/Colors';
import LinearGradient from 'react-native-linear-gradient';
import CustomBtn from '../components/CustomBtn';

const Register = props => {
  const navigation = useNavigation();
  const route = useRoute();
  const phone_ref = useRef(null);
  const [loading, setLoading] = useState(false);
  const [validation, setValidation] = useState(false);
  const [customer_name, setCustomerName] = useState('');
  const [phone_with_code_value, setPhoneWithCodeValue] = useState(
    route?.params?.phone_with_code_value,
  );
  const [phone_number_value, setPhoneNumber] = useState(
    route?.params?.phone_number_value,
  );
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [isTermsModalVisible, setIsTermsModalVisible] = useState(false);
  const [isPrivacyPolicyModalVisible, setIsPrivacyPolicyModalVisible] =
    useState(false);
  const [privacy_result, setPrivacyResult] = useState([]);
  const [termsandconditions, setTermsAndConditions] = useState([]);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [focusedInput, setFocusedInput] = useState(null);

  const handleBackButtonClick = () => {
    navigation.goBack();
  };

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible); // Toggle the visibility state
  };

  useEffect(() => {
    get_privacy();
    get_terms_and_conditions();
  }, []);

  const phone_reference = () => {
    setTimeout(() => {
      phone_ref.current.focus();
    }, 200);
  };

  const check_validation = async () => {
    if (isEmpty(customer_name) || isEmpty(password) || isEmpty(email)) {
      await setValidation(false);
      showError('Please fill all the details.');
      return;
    }

    if (!isValidEmail(email)) {
      await setValidation(false);
      showError('Please enter a valid email address.');
      return;
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
      await setValidation(false);
      showError(passwordError);
      return;
    }
    await setValidation(true);
    register();
  };

  const register = async () => {
    Keyboard.dismiss();
    setLoading(true);
    await axios({
      method: 'post',
      url: api_url + customer_registration,
      data: {
        name: customer_name,
        phone_with_code: phone_with_code_value,
        phone_number: phone_number_value,
        password: password,
        fcm_token: global.fcm_token,
        email: email,
      },
    })
      .then(async response => {
        setLoading(false);
        if (response.data.status == 0) {
          showError(response.data.message);
        } else {
          saveData(response.data);
        }
      })
      .catch(error => {
        setLoading(false);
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

  const terms_toggleModal = () => {
    setIsTermsModalVisible(true);
  };

  const privacy_policy_toggleModal = () => {
    setIsPrivacyPolicyModalVisible(true);
  };

  const terms_open_dialog = () => {
    setIsTermsModalVisible(false);
  };

  const privacy_policy_open_dialog = () => {
    setIsPrivacyPolicyModalVisible(false);
  };

  const get_privacy = async () => {
    setLoading(true);
    axios({
      method: 'post',
      url: api_url + customer_privacy_policy,
      data: { user_type: 1 },
    })
      .then(async response => {
        setLoading(false);
        setPrivacyResult(response.data.result);
      })
      .catch(error => {
        setLoading(false);
        showError('Sorry something went wrong');
      });
  };

  const get_terms_and_conditions = async () => {
    setLoading(true);
    axios({
      method: 'post',
      url: api_url + terms_and_conditions,
      data: { user_type: 1 },
    })
      .then(async response => {
        setLoading(false);
        console.log(response.data.result);
        setTermsAndConditions(response.data.result);
      })
      .catch(error => {
        setLoading(false);
        showError('Sorry something went wrong');
      });
  };

  const RenderItem = ({ item }) => {
    const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body>
${termsandconditions[0]?.description}
      </body>
    </html>
  `;
    return (
      <WebView
        source={{ html: htmlContent }}
        style={{ flex: 1 }}
        originWhitelist={['*']}
        startInLoadingState
      />
    );
  };

  const Privacy_policy_renderItem = () => {
    const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body>
${privacy_result[0]?.description}
      </body>
    </html>
  `;
    return (
      <WebView
        source={{ html: htmlContent }}
        style={{ flex: 1 }}
        originWhitelist={['*']}
        startInLoadingState
      />
    );
  };

  return (
    <LinearGradient colors={['#F9FAFF', '#FFFFFF']} style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        <StatusBar />
        <CustomHeader
          title="Register"
          onBackPress={() => navigation.goBack()}
        />
        <ScrollView
          style={{ padding: 20 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="always"
        >
          <Loader visible={loading} />

          <View style={styles.logoContainer}>
            <View style={styles.logo}>
              <Image
                source={require('../assets/img/logo.png')}
                style={styles.img}
                resizeMode="contain"
              />
            </View>

            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>
              Sign up to continue your wellness journey
            </Text>
          </View>

          {/* <Text
          style={{ fontSize: 20, color: colors.theme_fg_two, fontFamily: bold }}
        >
          Register
        </Text> */}
          {/* <View style={{ margin: 10 }} /> */}
          <View style={styles.formCard}>
            <View
              style={[
                styles.inputContainer,
                focusedInput === 'name' && { borderColor: colors.theme_bg },
              ]}
            >
              <Icon
                type={Icons.Ionicons}
                name="person-outline"
                color={colors.theme_fg_two}
                style={[
                  styles.textFieldIcon,
                  { fontSize: 25, marginRight: 10 },
                ]}
              />
              <TextInput
                style={styles.textField}
                placeholder="Customer Name"
                placeholderTextColor={colors.grey}
                underlineColorAndroid="transparent"
                onChangeText={text => setCustomerName(text)}
                onFocus={() => setFocusedInput('name')}
                onBlur={() => setFocusedInput(null)}
              />
            </View>
            {/* <View style={{ margin: 10 }} /> */}
            <View
              style={[
                styles.inputContainer,
                focusedInput === 'email' && { borderColor: colors.theme_bg },
              ]}
            >
              <Icon
                type={Icons.Ionicons}
                name="mail-outline"
                color={colors.theme_fg_two}
                style={[
                  styles.textFieldIcon,
                  { fontSize: 25, marginRight: 10 },
                ]}
              />
              <TextInput
                style={styles.textField}
                placeholder="Email"
                placeholderTextColor={colors.grey}
                underlineColorAndroid="transparent"
                onChangeText={text => setEmail(text)}
                onFocus={() => setFocusedInput('email')}
                onBlur={() => setFocusedInput(null)}
              />
            </View>

            <View
              style={[
                styles.inputContainer,
                focusedInput === 'phone' && { borderColor: colors.theme_bg },
              ]}
            >
              <Icon
                type={Icons.Ionicons}
                name="call-outline"
                color={COLORS.darkGray}
                size={20}
              />
              <TextInput
                style={styles.textField}
                value={phone_with_code_value}
                editable={true}
                placeholder="Phone Number"
                placeholderTextColor={colors.grey}
                onFocus={() => setFocusedInput('phone')}
                onBlur={() => setFocusedInput(null)}
              />
            </View>

            {/* <View style={{ margin: 10 }} /> */}
            <View
              style={[
                styles.inputContainer,
                focusedInput === 'pass' && { borderColor: colors.theme_bg },
              ]}
            >
              <Icon
                type={Icons.Ionicons}
                name="lock-closed-outline"
                color={colors.theme_fg_two}
                style={[
                  styles.textFieldIcon,
                  { fontSize: 26, marginRight: 10 },
                ]}
              />
              <TextInput
                style={styles.textField}
                placeholder="Password"
                placeholderTextColor={colors.grey}
                underlineColorAndroid="transparent"
                secureTextEntry={!isPasswordVisible}
                onChangeText={text => setPassword(text)}
                onFocus={() => setFocusedInput('pass')}
                onBlur={() => setFocusedInput(null)}
              />
              <TouchableOpacity onPress={togglePasswordVisibility}>
                <Icon
                  type={Icons.Ionicons}
                  name={isPasswordVisible ? 'eye-off-outline' : 'eye-outline'}
                  color={COLORS.darkGray}
                  size={20}
                />
              </TouchableOpacity>
            </View>
          </View>
          <View style={{ margin: 10 }} />
          <View style={{ marginTop: '10%' }} />
          <View style={{ justifyContent: 'center', alignItems: 'center' }}>
            <Text
              style={{
                fontFamily: regular,
                color: colors.theme_fg_two,
                fontSize: responsiveFontSize(1.5),
              }}
            >
              By clicking the Sign Up I agree that I have read and accepted the{' '}
            </Text>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                marginTop: 3,
              }}
            >
              <Text
                onPress={terms_toggleModal}
                style={{
                  fontFamily: bold,
                  color: 'blue',
                  fontSize: responsiveFontSize(1.7),
                  textAlign: 'center',
                }}
              >
                Terms of Use
              </Text>
              <Text>{` `}</Text>
              <Text
                onPress={privacy_policy_toggleModal}
                style={{
                  fontFamily: bold,
                  color: 'blue',
                  fontSize: responsiveFontSize(1.7),
                  textAlign: 'center',
                }}
              >
                , {` `} Privacy Policy
              </Text>
            </View>
          </View>
          <View style={{ marginTop: '10%' }} />
          <CustomBtn onPress={check_validation} title="Sign Up" />
          {/* <LinearGradient
            colors={[colors.theme_bg, '#5F8BFF']}
            style={styles.button}
          >
            <TouchableOpacity onPress={check_validation}>
              <Text style={styles.buttonText}>Sign Up</Text>
            </TouchableOpacity>
          </LinearGradient> */}
        </ScrollView>
        <Modal
          isVisible={isTermsModalVisible}
          onBackButtonPress={terms_toggleModal}
          style={{ backgroundColor: colors.theme_bg_three }}
        >
          <View style={{ flex: 1 }}>
            <RenderItem />

            <View style={{ margin: 10 }} />
            <TouchableOpacity
              activeOpacity={1}
              onPress={terms_open_dialog.bind(this)}
              style={{
                width: 150,
                backgroundColor: colors.green,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 5,
                height: 40,
                alignSelf: 'center',
              }}
            >
              <Text
                style={{
                  fontFamily: bold,
                  fontSize: 15,
                  color: colors.theme_fg_three,
                }}
              >
                Okay
              </Text>
            </TouchableOpacity>
          </View>
          <View style={{ margin: 10 }} />
        </Modal>

        <Modal
          isVisible={isPrivacyPolicyModalVisible}
          onBackButtonPress={privacy_policy_toggleModal}
          style={{ backgroundColor: colors.theme_bg_three }}
        >
          <View style={{ flex: 1 }}>
            <Privacy_policy_renderItem />

            <View style={{ margin: 10 }} />
            <TouchableOpacity
              activeOpacity={1}
              onPress={privacy_policy_open_dialog.bind(this)}
              style={{
                width: 150,
                backgroundColor: colors.green,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 5,
                height: 40,
                alignSelf: 'center',
              }}
            >
              <Text
                style={{
                  fontFamily: bold,
                  fontSize: 15,
                  color: colors.theme_fg_three,
                }}
              >
                Okay
              </Text>
            </TouchableOpacity>
          </View>
          <View style={{ margin: 10 }} />
        </Modal>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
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

  textFieldIcon: {
    marginRight: 10,
  },

  textField: {
    flex: 1,
    fontSize: 14,
    fontFamily: regular,
    color: COLORS.dark,
  },

  button: {
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: '#fff',
    fontFamily: bold,
    fontSize: 16,
  },

  eyeIconContainer: {
    position: 'absolute',
    right: 10,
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
    backgroundColor: colors.theme_bg_three,
    color: colors.theme_fg_two,
    fontSize: 14,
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
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.white,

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

export default connect(mapStateToProps, mapDispatchToProps)(Register);
