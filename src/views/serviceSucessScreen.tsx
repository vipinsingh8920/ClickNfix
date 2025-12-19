import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Modal,
  Platform,
  Dimensions,
  TouchableOpacity,
  SafeAreaView,
  Linking,
  Alert
} from "react-native";
import Moment from 'moment';
import Icon, { Icons } from '../components/Icons';
import { useNavigation,CommonActions } from "@react-navigation/native";
import * as colors from '../assets/css/Colors';
import { useRoute } from "@react-navigation/native";
import { responsiveFontSize } from "react-native-responsive-dimensions";
import LottieView from "lottie-react-native";
import COLORS from "./chat/component/Colors";
import { post } from "../components/axios";
import Loader from "../components/Loader";
import DropShadow from 'react-native-drop-shadow';
import { api_url, bold, booking_details, img_url, regular, status_change } from "../config/Constants";


const { width, height } = Dimensions.get("window");
const serviceSucessScreen = () => {
  const animation = useRef(null);
     const route = useRoute();
     const { bookingId }:any = route.params;

 const [loading, setLoading] = useState(false);
  const navigation:any = useNavigation();
  const [visible, setVisible] = useState(false);
  const [loader_view, setLodaer] = useState(false);
  const [showButton,setShowButton]=useState(true);
  const [data, setData] = useState(undefined);

  const get_status_background = slug => {
    if (slug == 'error') {
      return { backgroundColor: colors.error_background };
    } else if (slug == 'warning') {
      return { backgroundColor: colors.warning_background };
    } else {
      return { backgroundColor: colors.success_background };
    }
  };

  

   const call = phone_with_code => {
      let phoneNumber = phone_with_code;
      if (Platform.OS !== 'android') {
        phoneNumber = `telprompt:${phone_with_code}`;
      } else {
        phoneNumber = `tel:${phone_with_code}`;
      }
  
      Linking.canOpenURL(phoneNumber)
        .then(supported => {
          if (!supported) {
            Alert.alert('Phone number is not available');
          } else {
            return Linking.openURL(phoneNumber);
          }
        })
        .catch(err => console.log(err));
    };

    const get_status_foreground = slug => {
      if (slug == 'error') {
        return { color: colors.error };
      } else if (slug == 'warning') {
        return { color: colors.warning };
      } else {
        return { color: colors.success };
      }
    };

    
  const goToHome = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Home' }],
      })
    );
  };

  useEffect(() => {
     get_service_details();
   }, []);
 
   const get_service_details = async () => {
    setLodaer(true);
     const result = await post(booking_details,{ service_id: bookingId })
     console.log(result.data.result)
     setData(result.data.result);
     setLodaer(false);
   };
  
     const show_products = products => {
       let list = JSON.parse(products);
       return list.map((data, i) => {
         return (
           <View
             style={{
               flexDirection: 'row',
               width: '100%',
               alignItems: 'center',
               justifyContent: 'center',
               padding: 5,
             }}
           >
             <View
               style={{
                 width: '10%',
                 alignItems: 'flex-start',
                 justifyContent: 'center',
               }}
             >
               <View
                 style={{
                   height: 25,
                   width: 25,
                   borderWidth: 1,
                   borderColor: colors.theme_fg_three,
                   borderRadius: 5,
                 }}
               >
                 <Image
                   style={{
                     height: undefined,
                     width: undefined,
                     flex: 1,
                     borderRadius: 5,
                   }}
                   source={{ uri: img_url + data?.service_image }}
                 />
               </View>
             </View>
             <View
               style={{
                 width: '70%',
                 alignItems: 'flex-start',
                 justifyContent: 'center',
               }}
             >
               <Text
                 style={{
                   fontSize: 12,
                   color: colors.theme_fg_two,
                   fontFamily: regular,
                   letterSpacing: 1,
                 }}
               >
                 {data.service_name}
               </Text>
               <Text
                 style={{
                   fontSize: 12,
                   color: colors.theme_fg_two,
                   fontFamily: regular,
                   letterSpacing: 1,
                 }}
               >
                 x{data.qty}
               </Text>
             </View>
             <View
               style={{
                 width: '20%',
                 alignItems: 'flex-end',
                 justifyContent: 'center',
               }}
             >
               <Text
                 style={{
                   fontSize: 12,
                   color: colors.theme_fg_two,
                   fontFamily: regular,
                   letterSpacing: 1,
                 }}
               >
                 x{data.qty}
               </Text>
             </View>
           </View>
         );
       });
     };

  return (
    <SafeAreaView style={{backgroundColor:COLORS.white,flex:1}}>
        <Loader visible={loader_view} />
    <ScrollView contentContainerStyle={styles.container}>
    <View style={styles.animationContainer}>
    <LottieView 
        ref={animation}
        source={require('./Emergency/success/success.json')}
        autoPlay
        loop={true}
        style={{ width: 200, height: 200 }}
      />
      </View>
      <Text style={[styles.title,{textAlign: 'center'}]}>Request Sent Successfully 🎉</Text>


<Text style={styles.message}>
Thanks! Our partners will reach out to you shortly.
</Text>
     
{data != undefined && (
       <>
          
          <DropShadow
            style={{
              margin: 10,
              marginTop: -10,
              alignItems: 'center',
              justifyContent: 'center',
              shadowColor: '#000',
              elevation: 4,
              shadowOffset: {
                width: 0,
                height: 0,
              },
              shadowOpacity: 0.3,
              shadowRadius: 3,
            }}
          >
            <View
              style={{
                padding: 20,
                borderRadius: 10,
                backgroundColor: colors.theme_fg_three,
              }}
            >
              

              <View style={{ margin: 10 }} />
              <View style={{ flexDirection: 'row' }}>
                <View style={{ width: '10%', justifyContent: 'center' }}>
                  <Icon
                    type={Icons.FontAwesome}
                    name="euro"
                    style={{ fontSize: 15, color: colors.grey }}
                  />
                </View>
                <View style={{ width: '90%', justifyContent: 'center' }}>
                  <Text
                    style={{
                      fontFamily: regular,
                      color: colors.grey,
                      fontSize: 14,
                    }}
                  >
                    Amount to pay : {global.currency}
                    {data.total}
                  </Text>
                </View>
              </View>
              <View
                style={{
                  borderBottomWidth: 0.5,
                  borderStyle: 'dashed',
                  borderColor: colors.grey,
                  marginTop: 15,
                  marginBottom: 15,
                }}
              />
              <View style={{ flexDirection: 'row' }}>
                <View style={{ width: '10%',  }}>
                  <Icon
                    type={Icons.Feather}
                    name="map-pin"
                    style={{ fontSize: 15, color: colors.grey,marginTop:7 }}
                  />
                </View>
                <View style={{ width: '90%', justifyContent: 'center' }}>
                  <Text
                    style={{
                      fontFamily: regular,
                      color: colors.grey,
                      fontSize: 14,
                    }}
                  >
                    {data.address}
                  </Text>
                  <Text
                    style={{
                      fontFamily: regular,
                      color: colors.grey,
                      fontSize: 14,
                      marginVertical:10
                    }}
                  >
                   Name: {data.first_name}
                  </Text>
                  <Text
                    style={{
                      fontFamily: regular,
                      color: colors.grey,
                      fontSize: 14,
                    }}
                  >
                   Mobile: {data.phone}
                  </Text>
                </View>
              </View>
              <View
                style={{
                  borderBottomWidth: 0.5,
                  borderStyle: 'dashed',
                  borderColor: colors.grey,
                  marginTop: 15,
                  marginBottom: 15,
                }}
              />
              <View style={{ flexDirection: 'row' }}>
                <View style={{ width: '10%', justifyContent: 'center' }}>
                  <Icon
                    type={Icons.Feather}
                    name="clock"
                    style={{ fontSize: 15, color: colors.grey }}
                  />
                </View>
                <View style={{ width: '90%', justifyContent: 'center' }}>
                  <Text
                    style={{
                      fontFamily: regular,
                      color: colors.grey,
                      fontSize: 14,
                    }}
                  >
                    {Moment(data.booking_date).format('DD MMM-YYYY')} /{' '}
                    {data.booking_time}
                  </Text>
                </View>
              </View>
            </View>
          </DropShadow>
          <DropShadow
            style={{
              margin: 10,
              shadowColor: '#000',
              elevation: 4,
              shadowOffset: {
                width: 0,
                height: 0,
              },
              shadowOpacity: 0.2,
              shadowRadius: 2,
            }}
          >
            <View
              style={{
                padding: 20,
                backgroundColor: colors.theme_bg_three,
                borderRadius: 10,
              }}
            >
              <View style={{ flexDirection: 'row' }}>
                <View style={{ width: '50%', alignItems: 'flex-start' }}>
                  <Text
                    style={{
                      fontFamily: regular,
                      color: colors.grey,
                      fontSize: 12,
                    }}
                  >
                    Payment Method
                  </Text>
                  <View style={{ margin: 5 }} />
                  <Text
                    style={{
                      fontFamily: regular,
                      color: colors.theme_fg_two,
                      fontSize: 14,
                    }}
                  >
                    {data.payment_name}
                  </Text>
                  <View style={{ margin: 5 }} />
                  <View
                    style={[
                      {
                        padding: 5,
                        justifyContent: 'center',
                        alignItems: 'center',
                        borderRadius: 5,
                        width: '100%',
                      },
                      get_status_background(data.status_type),
                    ]}
                  >
                    <Text
                      style={[
                        {
                          fontFamily: regular,
                          color: colors.error,
                          fontSize: 12,
                        },
                        get_status_foreground(data.status_type),
                      ]}
                    >
                      {data.status}
                    </Text>
                  </View>
                </View>
                <View style={{ width: '50%', alignItems: 'flex-end' }}>
                  <View style={{ margin: 2 }} />
                  <Text
                    style={{
                      fontFamily: regular,
                      color: colors.grey,
                      fontSize: 14,
                    }}
                  >
                    #{data.id}
                  </Text>
                  <View style={{ margin: 5 }} />
                </View>
              
              </View>
              <View style={{ margin: 10 }} />
             
              <View
                style={{
                  borderBottomWidth: 1,
                  borderStyle: 'dashed',
                  borderColor: colors.grey,
                }}
              />
              <View style={{ margin: 5 }} />
              <Text
                style={{
                  fontFamily: regular,
                  color: colors.theme_fg,
                  fontSize: 16,
                }}
              >
                Services
              </Text>
              <View style={{ margin: 2 }} />
              {show_products(data.items)}

              

            </View>
            <TouchableOpacity style={styles.button} onPress={goToHome}>
        <Text style={styles.buttonText}>Go to Home</Text>
      </TouchableOpacity>
          </DropShadow>
          <View style={{ margin: 30 }} />
        </>
      )}

    </ScrollView>
    </SafeAreaView> 
  );
};

export default serviceSucessScreen;

const styles = StyleSheet.create({
    container: {
      flexGrow: 1,
      backgroundColor: COLORS.white,
      padding: 10,
      paddingBottom: 40,
    },
    card: {
      backgroundColor: COLORS.white,
      borderRadius: 16,
      padding: 16,
      marginBottom: 20,
      shadowColor: COLORS.dark,
      shadowOpacity: 0.05,
      shadowRadius: 6,
      elevation: 3,
    },
    title: {
      fontSize: responsiveFontSize(2.5),
      fontWeight: "700",
      color: COLORS.dark,
      marginBottom: 8,
    },
    desc: {
      fontSize: responsiveFontSize(2.2),
      color: COLORS.dark,
      marginBottom: 12,
      lineHeight: 20,
    },
    imageRow: {
      flexDirection: "row",
      marginBottom: 15,
    },
    image: {
      width: 240,
      height: 150,
      backgroundColor:COLORS.grey,
      borderRadius: 10,
      marginRight: 10,
    },
    metaRow: {
      flexDirection: "row",
      marginBottom: 20,
    },
    metaLabel: {
      fontSize: responsiveFontSize(2.2),
      fontWeight: "600",
      color: COLORS.dark,
      marginRight: 6,
    },
    metaValue: {
      fontSize: responsiveFontSize(2.2),
      color: COLORS.dark,
      flexShrink: 1,
    },
    status: {
      fontSize: 14,
      fontWeight: "600",
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 8,
    },
  
    message: {
      fontSize: 16,
      color: COLORS.dark,
      textAlign: 'center',
      lineHeight: 24,
      marginBottom: 32,
      paddingHorizontal: 10,
      },
 
   
    btnText: {
      textAlign: "center",
      color: COLORS.white,
      fontSize: 17,
      fontWeight: "600",
    },
    thumbnail: {
      width: 150,
      height: 150,
      borderRadius: 10,
    },
    modalContainer: {
      flex: 1,
      backgroundColor: COLORS.transprant,
      justifyContent: 'center',
      alignItems: 'center',
    },
    scrollContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    fullImage: {
      width: width,
      height: height,
    },
    closeButton: {
      position: 'absolute',
      top: 40,
      right: 20,
      width:50,
      height:50,
      backgroundColor: COLORS.dark,
      justifyContent:'center',
      alignItems:'center',
      borderRadius: 25,
    },
    closeText: {
      fontSize: responsiveFontSize(3.1),
      color: COLORS.white,
      fontWeight:'bold',
    },
    animationContainer: {
     alignItems:'center',
     justifyContent:'center'
    },
    lottie: {
      width: 180,
      height: 180,
    },
    button: {
      marginTop:7,
      backgroundColor:COLORS.green,
      paddingVertical: 12,
      paddingHorizontal: 30,
      borderRadius: 10,
    },
    buttonText: {
      color: COLORS.white,
      fontSize: 16,
    },
  });
  