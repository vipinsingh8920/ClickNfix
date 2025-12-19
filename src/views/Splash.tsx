import React, { useState, useCallback, useEffect } from 'react';
import { StyleSheet, View, Image, Text, Platform,PermissionsAndroid } from 'react-native';
import { bold, logo_with_name, api_url, customer_app_settings } from '../config/Constants';
import { useNavigation, CommonActions, useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import PushNotificationIOS from "@react-native-community/push-notification-ios";
import PushNotification, { Importance } from "react-native-push-notification";
import * as colors from '../assets/css/Colors';
import { connect } from 'react-redux';
import {  updateProfilePicture, updateProfileName } from '../actions/CurrentAddressActions';
import { serviceUpdateDeliveryCharge } from '../actions/ServiceOrderActions';
import VersionNumber from 'react-native-version-number';
import { StatusBar } from '../components/StatusBar';
import NetInfo from "@react-native-community/netinfo";
import * as Animatable from 'react-native-animatable';
import { AsyncGet, AsyncSet } from '../components/AsyncGetSet';
import messaging from "@react-native-firebase/messaging";
import { getAndSaveFcmToken } from '../vendorFile/utils/notificationsPermision';
import Loader from '../components/Loader';

const Splash = (props:any) => {
  const navigation:any = useNavigation();
  const app_version_code = VersionNumber.buildVersion;
  const [poweredByText, setPoweredByText] = useState('');
  const [companyText, setCompanyText] = useState('');
  const [hasTyped, setHasTyped] = useState(false); // Track if typing has already completed
  const poweredBy = 'Powered by ';
  const companyName = 'Clicknfix';
  const typingDelay = 10; 
  const[loading,setLoading]=useState(false);

  const requestNotificationPermission = useCallback(async (): Promise<boolean> => {
    try {
      if (Platform.OS === "ios") {
        const authStatus = await messaging().requestPermission({
          alert: true,
          announcement: true,
          badge: true,
          carPlay: true,
          sound: true,
        });

        const enabled =
          authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
          authStatus === messaging.AuthorizationStatus.PROVISIONAL;

        return enabled;
      } else if (Platform.OS === "android") {
        if (Platform.Version >= 33) {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
          );
          return granted === PermissionsAndroid.RESULTS.GRANTED;
        }
        return true; // Android < 13
      }
      return false;
    } catch (error) {
      console.error("Error requesting notification permission:", error);
      return false;
    }
  }, []);



  useEffect(() => {
    let isMounted = true; // avoid state updates if component unmounts

    const checkPermission = async () => {
      const granted = await requestNotificationPermission();
      if (isMounted) {
        console.log("Notification permission granted:", granted);
        getAndSaveFcmToken();
        // optionally set state here if needed
      }
    };

    checkPermission();

    return () => {
      isMounted = false;
    };
  }, [requestNotificationPermission]);

const animation_loading=()=>{
  if (hasTyped) return;
    let index = 0;
    const animatePoweredBy = () => {
        setPoweredByText((prev) => prev + poweredBy[index]);
        index++;
        if (index < poweredBy.length) {
            setTimeout(() => {
                requestAnimationFrame(animatePoweredBy);
            }, typingDelay);
        } else {
            animateCompanyName();
        }
    };
    animatePoweredBy();
}
const animateCompanyName = () => {
    let index = 0;
    const animate = () => {
        setCompanyText((prev) => prev + companyName[index]);
        index++;
        if (index < companyName.length) {
            setTimeout(() => {
                requestAnimationFrame(animate);
            }, typingDelay);
        } else {
            setHasTyped(true);
            app_settings(); // Call your function after typing completes
        }
    };
    animate();
};

  useFocusEffect(
    useCallback(() => {
      const checkConnection = () => {
        NetInfo.fetch().then((state) => {
          if (!state.isConnected) {
            navigation.navigate("NoInternet");
          } 
          else{
            animation_loading()
          }
        });
      };
  
      // Call immediately
      checkConnection();
  
      // Set up interval to check every 10 seconds
      const interval = setInterval(checkConnection, 5000);
  
      // Cleanup on unmount or when the screen loses focus
      return () => clearInterval(interval);
    }, [])
  );


  const channel_create = () => {
    PushNotification.createChannel(
      {
        channelId: "handyman", // (required)
        channelName: "Booking", // (required)
        channelDescription: "Online Booking Solution", // (optional) default: undefined.
        importance: Importance.HIGH, // (optional) default: Importance.HIGH. Int value of the Android notification importance
        vibrate: true, // (optional) default: true. Creates the default vibration pattern if true.
      },
      (created) => console.log(`createChannel returned '${created}'`) // (optional) callback returns whether the channel was created, false means it already existed.
    );
  }

  const configure = () => {
    PushNotification.configure({

      // (optional) Called when Token is generated (iOS and Android)
      onRegister: function (token) {
        AsyncSet('fcm_token',token.token,'string');
        global.fcm_token = token.token;
        console.log(global.fcm_token)
      },

      // (required) Called when a remote is received or opened, or local notification is opened
      onNotification: function (notification) {
        console.log("NOTIFICATION:", notification);

        // process the notification

        // (required) Called when a remote is received or opened, or local notification is opened
        notification.finish(PushNotificationIOS.FetchResult.NoData);
      },

      // (optional) Called when Registered Action is pressed and invokeApp is false, if true onNotification will be called (Android)
      onAction: function (notification) {
        console.log("ACTION:", notification.action);
        console.log("NOTIFICATION:", notification);

        // process the action
      },

      // (optional) Called when the user fails to register for remote notifications. Typically occurs when APNS is having issues, or the device is a simulator. (iOS)
      onRegistrationError: function (err) {
        console.error(err.message, err);
      },

      // IOS ONLY (optional): default: all - Permissions to register.
      permissions: {
        alert: true,
        badge: true,
        sound: true,
      },

      // Should the initial notification be popped automatically
      // default: true
      popInitialNotification: true,

      /**
       * (optional) default: true
       * - Specified if permissions (ios) and token (android and ios) will requested or not,
       * - if not, you must call PushNotificationsHandler.requestPermissions() later
       * - if you are not using remote notification or do not have Firebase installed, use this:
       *     requestPermissions: Platform.OS === 'ios'
       */
      requestPermissions: true,
    });
  }



  const app_settings = async () => {

    axios({
      method: 'get',
      url: api_url + customer_app_settings,
    })
      .then(async response => {
        if (Platform.OS === "android") {
          configure();
          channel_create();
        } else {
          global.fcm_token = "123456";
        }
        if (response.data.result.android_latest_version.version_code > app_version_code) {
          //navigate_update_app('https://play.google.com/store/apps/details?id=com.dearhandy.customer');
          await saveData(response.data.result)
        } else {
          props.serviceUpdateDeliveryCharge(response.data.result.delivery_charge);
          await saveData(response.data.result)

        }
      })
      .catch(error => {
        console.log(error);
        //showError(error)
      });
  }



  const saveData = async (data) => {
    const id = await AsyncStorage.getItem('id');
    const customer_name = await AsyncStorage.getItem('customer_name');
    const phone_number = await AsyncStorage.getItem('phone_number');
    const phone_with_code = await AsyncStorage.getItem('phone_with_code');
    const email = await AsyncStorage.getItem('email');
    const profile_picture = await AsyncStorage.getItem('profile_picture');

    global.app_name = data.app_name;
    global.currency = data.default_currency;
    global.currency_short_code = data.currency_short_code;
    global.user_type = data.user_type;
    global.admin_contact_number = data.contact_number;
    global.razorpay_key = data.razorpay_key;
    global.mode = data.mode;
    global.fcm_token = global.fcm_token ? global.fcm_token : '123456';
    await props.updateProfilePicture(profile_picture);
    await props.updateProfileName(customer_name);
    
    // setTimeout(() => {  // Add a delay before navigating
      if (id !== null) {
          global.id = id;
          global.customer_name = customer_name;
          global.phone_number = phone_number;
          global.phone_with_code = phone_with_code;
          global.email = email;
          global.profile_picture = profile_picture;
          navigate_app();
      } else {
          global.id = 0;
          navigate_app();
      }
  // }, 1500); // **Delay for 2 seconds before navigating**
};
 
  const navigate_app = async () => {
     const userString = await AsyncGet('userDetail','array');
     if(userString){
        setLoading(true)
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [{ name: "CheckCredentailsScreen" }],
            })
          );
        setLoading(false)
     }
    else if (global.id) {
      setLoading(false)
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: "Home" }],
        })
      );
    } else {
      setLoading(false)
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: "LoginHome" }],
        })
      );
    }
  }

  return (
    <View style={styles.background}>
      <StatusBar/>
      <Loader visible={loading} />
       <Animatable.View
          style={styles.logo_container}
          animation="zoomIn"
          duration={800}  
          delay={500}     
          iterationCount={1}  
          easing="ease-out" >
        <Image style={styles.logo} source={logo_with_name} />
          </Animatable.View>
          <View style={styles.bottomTextContainer}>
        <Text style={styles.typingText}>
          {poweredByText}{' '}
          <Text style={styles.companyText}>
            {companyText}
          </Text>
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  background: {
    height: '100%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.theme_bg_three,
  },
  logo_container: {
    marginBottom: 50,  

  },
  bottomTextContainer: {
    position: 'absolute',
    bottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  typingText: {
    fontSize: 16,
    color: '#000',
    letterSpacing: 1,
  },
  companyText: {
    fontSize: 16,
    fontFamily: 'bold', 
    fontWeight: 'bold',
    color: '#000',
    letterSpacing: 1,
  },
    logo: {
      width: 250, 
      height: 250, 
      resizeMode: 'contain',  
    },
  spl_text: {
    fontFamily: bold,
    fontSize: 18,
    color: colors.theme_fg,
    letterSpacing: 2
  },
});

function mapStateToProps(state) {
  return {
    delivery_charge: state.service_order.delivery_charge,
  };
}

const mapDispatchToProps = (dispatch) => ({
  updateProfilePicture: (data) => dispatch(updateProfilePicture(data)),
  updateProfileName: (data) => dispatch(updateProfileName(data)),
  serviceUpdateDeliveryCharge: (data) => dispatch(serviceUpdateDeliveryCharge(data)),
});

export default connect(mapStateToProps, mapDispatchToProps)(Splash);

