// import React, { useState, useEffect } from 'react';
// import {
//   StyleSheet,
//   Image,
//   View,
//   SafeAreaView,
//   Text,
//   ScrollView,
//   TouchableOpacity,
// } from 'react-native';
// import * as colors from '../assets/css/Colors';
// import Icon, { Icons } from '../components/Icons';
// import { regular, bold, home, api_url, img_url } from '../config/Constants';
// import { useNavigation } from '@react-navigation/native';
// import axios from 'axios';
// import { connect } from 'react-redux';
// import {
//   updateCurrentAddress,
//   updateCurrentLat,
//   updateCurrentLng,
//   currentTag,
//   updateAddress,
// } from '../actions/CurrentAddressActions';
// import Loader from '../components/Loader';
// import { StatusBar } from '../components/StatusBar';
// import NetInfo from '@react-native-community/netinfo';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import COLORS from '../components/Colors';
// import { showError } from '../utils/Message';
// import FastImage from 'react-native-fast-image';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';

// const Home = props => {
//   const navigation = useNavigation();
//   const [loading, setLoading] = useState(false);
//   const [banners, setBanners] = useState([]);
//   const [service_types, setServiceTypes] = useState([]);
//   const [notice, setNotice] = useState(false);

//   const insets = useSafeAreaInsets();

//   const handleChatPress = () => {
//     navigation.navigate('EmergencyScreen');
//   };

//   useEffect(() => {
//     important_notice();
//     const unsubscribe = navigation.addListener('focus', async () => {
//       get_home();
//     });
//     return unsubscribe;
//   }, []);

//   async function important_notice() {
//     try {
//       const hasSeenNotice = await AsyncStorage.getItem('hasSeenNotice');
//       if (!hasSeenNotice) {
//         setNotice(true);
//         await AsyncStorage.setItem('hasSeenNotice', 'true');
//       } else {
//         setNotice(false);
//       }
//     } catch (error) {
//       console.error('Failed to check AsyncStorage:', error);
//     }
//   }

//   useEffect(() => {
//     const checkConnection = () => {
//       NetInfo.fetch().then(state => {
//         if (!state.isConnected) {
//           navigation.navigate('NoInternet');
//         }
//       });
//     };

//     // Call the function immediately
//     checkConnection();

//     // Set up interval to call it every 10 seconds
//     const interval = setInterval(checkConnection, 5000); // 10 seconds

//     // Cleanup on unmount
//     return () => clearInterval(interval);
//   }, []);

//   const get_home = async () => {
//     setLoading(true);
//     await axios({
//       method: 'post',
//       url: api_url + home,
//       data: { customer_id: global.id },
//     })
//       .then(async response => {
//         setLoading(false);
//         if (response.data.status == 1) {
//           setBanners(response.data.result.banners);
//           setServiceTypes(response.data.result.service_types);
//         }
//       })
//       .catch(error => {
//         setLoading(false);
//         showError('Sorry something went wrong');
//       });
//   };

//   const navigate_service_details = data => {
//     if (data.is_upcoming == 1) {
//       navigation.navigate('ComingSoon');
//     } else {
//       navigation.navigate('Service', { data: data });
//     }
//   };

//   const search = () => {
//     navigation.navigate('Search', {
//       lat: props.current_lat,
//       lng: props.current_lng,
//     });
//   };

//   const profile = () => {
//     navigation.navigate('Profile');
//   };
//   const set_address = () => {
//     navigation.navigate('SelectCurrentLocation');
//   };

//   const banners_list = () => {
//     return banners.map(data => {
//       return (
//         <TouchableOpacity activeOpacity={1}>
//           <Image
//             source={{ uri: img_url + data.banners }}
//             imageStyle={styles.home_style2}
//             style={styles.home_style3}
//           />
//         </TouchableOpacity>
//       );
//     });
//   };

//   const services_list = values => {
//     return values.map(data => {
//       return (
//         <TouchableOpacity
//           onPress={navigate_service_details.bind(this, data)}
//           activeOpacity={1}
//           style={{
//             margin: 1,
//             width: 100,
//             height: 120,
//             backgroundColor: colors.theme_bg_three,
//             padding: 5,
//             alignItems: 'center',
//             justifyContent: 'center',
//           }}
//         >
//           <Image
//             source={{ uri: img_url + data.category_icon }}
//             style={{ width: 50, height: 50 }}
//           />
//           <View style={{ margin: 5 }} />
//           <Text
//             style={{
//               fontSize: 12,
//               fontFamily: regular,
//               color: colors.theme_fg_two,
//             }}
//           >
//             {data.service_category}
//           </Text>
//         </TouchableOpacity>
//       );
//     });
//   };

//   const view_service_types = () => {
//     return service_types.map(data => {
//       return (
//         <View>
//           <Text
//             style={{
//               fontSize: 15,
//               fontFamily: bold,
//               color: colors.theme_fg_two,
//               padding: 10,
//             }}
//           >
//             {data.service_type}
//           </Text>
//           <View style={{ flexDirection: 'row' }}>
//             <ScrollView
//               horizontal={true}
//               showsHorizontalScrollIndicator={false}
//             >
//               {services_list(data.service_categories)}
//             </ScrollView>
//           </View>
//         </View>
//       );
//     });
//   };

//   return (
//     <SafeAreaView
//       style={[
//         styles.container,
//         { paddingTop: insets.top, paddingBottom: insets.bottom },
//       ]}
//     >
//       <Loader visible={loading} />

//       <StatusBar />
//       <ScrollView showsVerticalScrollIndicator={false}>
//         {!global.id ? (
//           <View style={{ padding: 10, flexDirection: 'row' }}>
//             <TouchableOpacity
//               onPress={search}
//               activeOpacity={1}
//               style={{
//                 height: 45,
//                 borderRadius: 10,
//                 padding: 10,
//                 borderColor: colors.theme_bg_three,
//                 justifyContent: 'center',
//                 backgroundColor: colors.theme_bg_three,
//                 width: '100%',
//               }}
//             >
//               <Text
//                 style={{
//                   fontSize: 14,
//                   color: colors.grey,
//                   fontFamily: regular,
//                 }}
//               >
//                 Search services...
//               </Text>
//             </TouchableOpacity>
//           </View>
//         ) : (
//           <>
//             <View style={styles.header}>
//               <View style={{ width: '100%', flexDirection: 'row' }}>
//                 {/* <TouchableOpacity onPress={set_address} style={{ width:'10%' }}>
//               <Icon type={Icons.Ionicons} name="location" color={colors.theme_fg_two} style={{ fontSize:25, color:colors.theme_fg }} />
//             </TouchableOpacity> */}
//                 <View style={{ width: '90%', padding: 5 }}>
//                   <Text
//                     style={{
//                       color: colors.theme_fg_two,
//                       fontFamily: bold,
//                       fontSize: 20,
//                       paddingLeft: 5,
//                     }}
//                   >
//                     Hi, {props.profile_name} 👋🏻
//                   </Text>
//                 </View>
//                 <TouchableOpacity
//                   onPress={profile}
//                   activeOpacity={1}
//                   style={{ paddingRight: 5 }}
//                 >
//                   <Image
//                     style={{ height: 35, width: 35, borderRadius: 50 }}
//                     source={{ uri: img_url + props.profile_picture }}
//                   ></Image>
//                 </TouchableOpacity>
//               </View>
//             </View>
//             <View style={{ padding: 10, flexDirection: 'row' }}>
//               <TouchableOpacity
//                 onPress={search}
//                 activeOpacity={1}
//                 style={{
//                   height: 45,
//                   borderRadius: 10,
//                   padding: 10,
//                   borderColor: colors.theme_bg_three,
//                   justifyContent: 'center',
//                   backgroundColor: colors.theme_bg_three,
//                   width: '100%',
//                 }}
//               >
//                 <Text
//                   style={{
//                     fontSize: 14,
//                     color: colors.grey,
//                     fontFamily: regular,
//                   }}
//                 >
//                   Search services...
//                 </Text>
//               </TouchableOpacity>
//               <TouchableOpacity
//                 style={styles.emergencyBtn}
//                 onPress={handleChatPress}
//               >
//                 {/* <Image
//                   style={{ width: 110, height: 75 }}
//                   //resizeMode="contain"
//                   source={require('../assets/img/gif.gif')}
//                 /> */}
//                 <FastImage
//                   style={{
//                     width: 210,
//                     height: 170,
//                     marginTop: -53,
//                     marginRight: -45,
//                   }}
//                   source={require('../assets/img/gif1.gif')}
//                   resizeMode={FastImage.resizeMode.stretch}
//                 />
//               </TouchableOpacity>
//             </View>
//           </>
//         )}

//         <View style={{ flexDirection: 'row', padding: 10 }}>
//           <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
//             {banners_list()}
//           </ScrollView>
//         </View>
//         {view_service_types()}
//         <View style={{ margin: 50 }} />
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: colors.bg_grey,
//   },
//   emergencyBtn: {
//     position: 'absolute',

//     right: 20,
//     zIndex: 999,
//   },
//   emergencyText: {
//     color: colors.theme_bg_three,
//     fontWeight: '600',
//     marginLeft: 6,
//   },
//   header: {
//     flex: 1,
//     justifyContent: 'flex-start',
//     alignItems: 'center',
//     flexDirection: 'row',
//     shadowColor: '#ccc',
//     shadowOffset: {
//       width: 0,
//       height: 1,
//     },
//     shadowOpacity: 0.18,
//     shadowRadius: 1.0,
//     elevation: 1,
//     padding: 10,
//     backgroundColor: colors.theme_bg_three,
//   },
//   searchBarContainer: {
//     borderColor: colors.light_grey,
//     borderRadius: 10,
//     borderWidth: 2,
//     height: 45,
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
//     paddingLeft: 10,
//     paddingRight: 5,
//     fontSize: 20,
//     color: colors.theme_fg,
//   },
//   textField: {
//     flex: 1,
//     padding: 5,
//     borderRadius: 10,
//     height: 45,
//     fontFamily: regular,
//   },
//   box_container: {
//     borderRadius: 10,
//   },
//   home_style2: {
//     borderRadius: 10,
//   },
//   home_style3: {
//     height: 140,
//     width: 260,
//     borderRadius: 10,
//     marginRight: 10,
//   },
//   modalOverlay: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(0,0,0,0.5)',
//   },
//   modalContainer: {
//     width: '90%',
//     backgroundColor: colors.warning_background,
//     padding: 10,
//     borderRadius: 10,
//     alignItems: 'center',
//     elevation: 10,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.3,
//     shadowRadius: 5,
//   },
//   modalTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 10,
//     color: 'red',
//   },
//   modalText: {
//     fontSize: 16,
//     textAlign: 'center',
//     marginBottom: 20,
//     color: 'grey',
//     color: colors.theme_bg_two,
//   },
// });

// function mapStateToProps(state) {
//   return {
//     current_lat: state.current_location.current_lat,
//     current_lng: state.current_location.current_lng,
//     current_address: state.current_location.current_address,
//     current_tag: state.current_location.current_tag,
//     address: state.current_location.address,
//     profile_name: state.current_location.profile_name,
//     profile_picture: state.current_location.profile_picture,
//   };
// }

// const mapDispatchToProps = dispatch => ({
//   updateAddress: data => dispatch(updateAddress(data)),
//   updateCurrentAddress: data => dispatch(updateCurrentAddress(data)),
//   updateCurrentLat: data => dispatch(updateCurrentLat(data)),
//   updateCurrentLng: data => dispatch(updateCurrentLng(data)),
//   currentTag: data => dispatch(currentTag(data)),
// });

// export default connect(mapStateToProps, mapDispatchToProps)(Home);

import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  Image,
  View,
  SafeAreaView,
  Text,
  ScrollView,
  TouchableOpacity,
  Animated,
  Easing,
} from 'react-native';
import * as colors from '../assets/css/Colors';
import Icon, { Icons } from '../components/Icons';
import { regular, bold, home, api_url, img_url } from '../config/Constants';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import { connect } from 'react-redux';
import {
  updateCurrentAddress,
  updateCurrentLat,
  updateCurrentLng,
  currentTag,
  updateAddress,
} from '../actions/CurrentAddressActions';
import Loader from '../components/Loader';
import { StatusBar } from '../components/StatusBar';
import NetInfo from '@react-native-community/netinfo';
import AsyncStorage from '@react-native-async-storage/async-storage';
import COLORS from '../components/Colors';
import { showError } from '../utils/Message';
import FastImage from 'react-native-fast-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CopilotStep, walkthroughable, useCopilot } from 'react-native-copilot';
import { responsiveHeight } from 'react-native-responsive-dimensions';
import LoginAlertModal from '../components/LoginAlertModal';

const WalkthroughableView = walkthroughable(View);

const Home = props => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [banners, setBanners] = useState([]);
  const [service_types, setServiceTypes] = useState([]);
  const [notice, setNotice] = useState(false);
  const [login, setLogin] = useState(false);

  const insets = useSafeAreaInsets();

  const pulse = useRef(new Animated.Value(1)).current;
  const glow = useRef(new Animated.Value(0)).current;

  const pulseLoopRef = useRef(null);
  const glowLoopRef = useRef(null);

  const { start } = useCopilot();

  useEffect(() => {
    const showDashboardGuide = async () => {
      const shown = await AsyncStorage.getItem('homeCopilotShown');
      if (!global.id == 0 && !shown && !loading) {
        setTimeout(start, 1200);
        setTimeout(async () => {
          await AsyncStorage.setItem('homeCopilotShown', 'true');
        }, 3000);
      }
    };
    showDashboardGuide();
  }, [service_types, loading]);

  const GetAsynData = async () => {
    try {
      const token = await AsyncStorage.getItem('auth_token');
      if (!token) {
        setLogin(true);
      }
    } finally {
      setLoading(false); 
    }
  };

  useEffect(() => {
    GetAsynData();
  }, []);

  useEffect(() => {
    const pulseSequence = Animated.sequence([
      Animated.timing(pulse, {
        toValue: 1.08,
        duration: 900,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
      Animated.timing(pulse, {
        toValue: 1,
        duration: 900,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ]);

    pulseLoopRef.current = Animated.loop(pulseSequence);
    pulseLoopRef.current.start();

    // Glow animation
    const glowSequence = Animated.sequence([
      Animated.timing(glow, {
        toValue: 0.9,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(glow, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]);

    glowLoopRef.current = Animated.loop(glowSequence);
    glowLoopRef.current.start();

    return () => {
      // Stop animations safely
      if (pulseLoopRef.current) pulseLoopRef.current.stop();
      if (glowLoopRef.current) glowLoopRef.current.stop();

      pulse.setValue(1);
      glow.setValue(0);
    };
  }, []);

  const handleChatPress = () => {
    navigation.navigate('EmergencyScreen');
  };

  useEffect(() => {
    important_notice();
    const unsubscribe = navigation.addListener('focus', async () => {
      get_home();
    });
    return unsubscribe;
  }, []);

  async function important_notice() {
    try {
      const hasSeenNotice = await AsyncStorage.getItem('hasSeenNotice');
      if (!hasSeenNotice) {
        setNotice(true);
        await AsyncStorage.setItem('hasSeenNotice', 'true');
      } else {
        setNotice(false);
      }
    } catch (error) {
      console.error('Failed to check AsyncStorage:', error);
    }
  }

  useEffect(() => {
    const checkConnection = () => {
      NetInfo.fetch().then(state => {
        if (!state.isConnected) {
          navigation.navigate('NoInternet');
        }
      });
    };

    // Call the function immediately
    checkConnection();

    // Set up interval to call it every 10 seconds
    const interval = setInterval(checkConnection, 5000); // 10 seconds

    // Cleanup on unmount
    return () => clearInterval(interval);
  }, []);

  const get_home = async () => {
    setLoading(true);
    await axios({
      method: 'post',
      url: api_url + home,
      data: { customer_id: global.id },
    })
      .then(async response => {
        setLoading(false);
        if (response.data.status == 1) {
          setBanners(response.data.result.banners);
          setServiceTypes(response.data.result.service_types);
        }
      })
      .catch(error => {
        setLoading(false);
        showError('Sorry something went wrong');
      });
  };

  const navigate_service_details = data => {
    if (data.is_upcoming == 1) {
      navigation.navigate('ComingSoon');
    } else {
      //only for emergency service provide
      navigation.navigate('ComingSoon');
      //navigation.navigate('Service', { data: data });
    }
  };

  const search = () => {
    navigation.navigate('Search', {
      lat: props.current_lat,
      lng: props.current_lng,
    });
  };

  const profile = () => {
    navigation.navigate('Profile');
  };
  const set_address = () => {
    navigation.navigate('SelectCurrentLocation');
  };

  const banners_list = () => {
    return banners.map(data => {
      return (
        <TouchableOpacity activeOpacity={1}>
          <Image
            source={{ uri: img_url + data.banners }}
            imageStyle={styles.home_style2}
            style={styles.home_style3}
          />
        </TouchableOpacity>
      );
    });
  };

  const services_list = values => {
    return values.map(data => {
      return (
        <TouchableOpacity
          onPress={navigate_service_details.bind(this, data)}
          activeOpacity={1}
          style={{
            margin: 1,
            width: 100,
            height: 120,
            backgroundColor: colors.theme_bg_three,
            padding: 5,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Image
            source={{ uri: img_url + data.category_icon }}
            style={{ width: 50, height: 50 }}
          />
          <View style={{ margin: 5 }} />
          <Text
            style={{
              fontSize: 12,
              fontFamily: regular,
              color: colors.theme_fg_two,
            }}
          >
            {data.service_category}
          </Text>
        </TouchableOpacity>
      );
    });
  };

  const view_service_types = () => {
    return service_types.map(data => {
      return (
        <View>
          <Text
            style={{
              fontSize: 15,
              fontFamily: bold,
              color: colors.theme_fg_two,
              padding: 10,
            }}
          >
            {data.service_type}
          </Text>
          <View style={{ flexDirection: 'row' }}>
            <ScrollView
              horizontal={true}
              showsHorizontalScrollIndicator={false}
            >
              {services_list(data.service_categories)}
            </ScrollView>
          </View>
        </View>
      );
    });
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
    >
      <Loader visible={loading} />

      <StatusBar />
      <ScrollView showsVerticalScrollIndicator={false}>
        {!global.id ? (
          <View style={{ padding: 10, flexDirection: 'row' }}>
            <TouchableOpacity
              onPress={search}
              activeOpacity={1}
              style={{
                height: 45,
                borderRadius: 10,
                padding: 10,
                borderColor: colors.theme_bg_three,
                justifyContent: 'center',
                backgroundColor: colors.theme_bg_three,
                width: '100%',
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  color: colors.grey,
                  fontFamily: regular,
                }}
              >
                Search services...
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <View style={styles.header}>
              <View style={{ width: '100%', flexDirection: 'row' }}>
                {/* <TouchableOpacity onPress={set_address} style={{ width:'10%' }}>
              <Icon type={Icons.Ionicons} name="location" color={colors.theme_fg_two} style={{ fontSize:25, color:colors.theme_fg }} />
            </TouchableOpacity> */}
                <View style={{ width: '90%', padding: 5 }}>
                  <Text
                    style={{
                      color: colors.theme_fg_two,
                      fontFamily: bold,
                      fontSize: 20,
                      paddingLeft: 5,
                    }}
                  >
                    Hi, {props.profile_name} 👋🏻
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={profile}
                  activeOpacity={1}
                  style={{ paddingRight: 5 }}
                >
                  <Image
                    style={{ height: 35, width: 35, borderRadius: 50 }}
                    source={{ uri: img_url + props.profile_picture }}
                  ></Image>
                </TouchableOpacity>
              </View>
            </View>
            <View style={{ padding: 10, flexDirection: 'row' }}>
              <TouchableOpacity
                onPress={search}
                activeOpacity={1}
                style={{
                  height: 45,
                  borderRadius: 10,
                  padding: 10,
                  borderColor: colors.theme_bg_three,
                  justifyContent: 'center',
                  backgroundColor: colors.theme_bg_three,
                  width: '100%',
                }}
              >
                <Text
                  style={{
                    fontSize: 14,
                    color: colors.grey,
                    fontFamily: regular,
                  }}
                >
                  Search services...
                </Text>
              </TouchableOpacity>

              <View
                style={{
                  position: 'absolute',
                  right: 10,
                  top: -28,
                  width: 120,
                  height: 120,
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 999,
                }}
              >
                <Animated.View
                  pointerEvents="none"
                  style={[
                    {
                      width: 110,
                      height: 45,
                      backgroundColor: 'rgba(255, 0, 0, 0.25)',
                      borderRadius: 50,
                      opacity: glow,
                      transform: [{ scale: pulse }],
                      position: 'absolute',
                    },
                  ]}
                />
                <TouchableOpacity
                  onPress={handleChatPress}
                  activeOpacity={0.85}
                >
                  <Animated.View
                    style={{
                      width: 150,
                      height: 150,
                      borderRadius: 60,
                      overflow: 'hidden',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transform: [{ scale: pulse }],
                      //backgroundColor:'red',
                      position: 'relative',
                    }}
                  >
                    <FastImage
                      style={{ width: '100%', height: '100%' }}
                      source={require('../assets/img/gif1.gif')}
                      resizeMode={FastImage.resizeMode.contain}
                    />
                    <CopilotStep
                      text="Tap here to request emergency service immediately."
                      order={1}
                      name="emergency"
                    >
                      <WalkthroughableView
                        style={{
                          width: 0,
                          height: 0,
                          opacity: 0,
                          position: 'absolute',
                          marginTop: responsiveHeight(5),
                        }}
                      />
                    </CopilotStep>
                  </Animated.View>
                </TouchableOpacity>
              </View>
            </View>
          </>
        )}

        <View style={{ flexDirection: 'row', padding: 10 }}>
          <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
            {banners_list()}
          </ScrollView>
        </View>
        {view_service_types()}
        <View style={{ margin: 50 }} />
      </ScrollView>
      <LoginAlertModal visible={login} onClose={() => setLogin(false)} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg_grey,
  },
  emergencyBtn: {
    position: 'absolute',

    right: 20,
    zIndex: 999,
  },
  emergencyText: {
    color: colors.theme_bg_three,
    fontWeight: '600',
    marginLeft: 6,
  },
  header: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexDirection: 'row',
    shadowColor: '#ccc',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
    elevation: 1,
    padding: 10,
    backgroundColor: colors.theme_bg_three,
  },
  searchBarContainer: {
    borderColor: colors.light_grey,
    borderRadius: 10,
    borderWidth: 2,
    height: 45,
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
    paddingLeft: 10,
    paddingRight: 5,
    fontSize: 20,
    color: colors.theme_fg,
  },
  textField: {
    flex: 1,
    padding: 5,
    borderRadius: 10,
    height: 45,
    fontFamily: regular,
  },
  box_container: {
    borderRadius: 10,
  },
  home_style2: {
    borderRadius: 10,
  },
  home_style3: {
    height: 140,
    width: 260,
    borderRadius: 10,
    marginRight: 10,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContainer: {
    width: '90%',
    backgroundColor: colors.warning_background,
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: 'red',
  },
  modalText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    color: 'grey',
    color: colors.theme_bg_two,
  },
  copilotRow: {},
});

function mapStateToProps(state) {
  return {
    current_lat: state.current_location.current_lat,
    current_lng: state.current_location.current_lng,
    current_address: state.current_location.current_address,
    current_tag: state.current_location.current_tag,
    address: state.current_location.address,
    profile_name: state.current_location.profile_name,
    profile_picture: state.current_location.profile_picture,
  };
}

const mapDispatchToProps = dispatch => ({
  updateAddress: data => dispatch(updateAddress(data)),
  updateCurrentAddress: data => dispatch(updateCurrentAddress(data)),
  updateCurrentLat: data => dispatch(updateCurrentLat(data)),
  updateCurrentLng: data => dispatch(updateCurrentLng(data)),
  currentTag: data => dispatch(currentTag(data)),
});

export default connect(mapStateToProps, mapDispatchToProps)(Home);
