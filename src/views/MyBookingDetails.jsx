import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  SafeAreaView,
  Text,
  TouchableOpacity,
  Image,
  Platform,
  Linking,
} from 'react-native';
import {
  bold,
  regular,
  service,
  api_url,
  booking_details,
  img_url,
  status_change,
} from '../config/Constants';
import * as colors from '../assets/css/Colors';
import { useNavigation, useRoute } from '@react-navigation/native';
import Icon, { Icons } from '../components/Icons';
import axios from 'axios';
import Loader from '../components/Loader';
//import database from '@react-native-firebase/database';
import Moment from 'moment';
import { StatusBar } from '../components/StatusBar';
import DropShadow from 'react-native-drop-shadow';
import CustomHeader from '../components/CustomHeader';
import { showError } from '../utils/Message';
import COLORS from '../components/Colors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


const MyBookingDetails = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const [data, setData] = useState(undefined);
  const [id, setId] = useState(route.params.data);
  const [loading, setLoading] = useState(false);

  const insets=useSafeAreaInsets();

  const handleBackButtonClick = () => {
    navigation.goBack();
  };

  useEffect(() => {
    get_service_details();
  }, []);

  const get_service_details = async () => {
    setLoading(true);
    console.log('object');
    await axios({
      method: 'post',
      url: api_url + booking_details,
      data: { service_id: id },
    })
      .then(async response => {
        setLoading(false);
        setData(response.data.result);
        console.log('resssss', response);
      })
      .catch(error => {
        setLoading(false);
        showError('Sorry something went wrong');
      });
  };

  const get_status_background = slug => {
    if (slug == 'error') {
      return { backgroundColor: colors.error_background };
    } else if (slug == 'warning') {
      return { backgroundColor: colors.warning_background };
    } else {
      return { backgroundColor: colors.success_background };
    }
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
                source={{ uri: img_url + data.service_image }}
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

  const get_notification_color = status => {
    if (status <= 5) {
      return colors.success;
    } else {
      return colors.error;
    }
  };

  const change_status = async slug => {
    console.log(api_url + status_change,{ service_id: id, slug: slug });
    setLoading(true);
    await axios({
      method: 'post',
      url: api_url + status_change,
      data: { service_id: id, slug: slug },
    })
      .then(async response => {
        setLoading(false);
        get_service_details();
      })
      .catch(error => {
        setLoading(false);
        showError('Sorry something went wrong');
      });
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

  return (
    <SafeAreaView style={[styles.container,{marginBottom:insets.bottom,paddingTop:insets.top}]}>
      <Loader visible={loading} />
      <StatusBar />
      <CustomHeader
        title="Booking detail"
        onBackPress={() => navigation.goBack()}
      />
      {data != undefined && (
        <ScrollView>
          <View
            style={{
              height: 80,
              backgroundColor: colors.theme_bg,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <View style={{ flexDirection: 'row',width: '90%' }}>
                <View style={{ width: '50%' }}>
                  <Text
                    style={{
                      fontWeight:'700',
                      color: COLORS.white,
                      fontSize: 16,
                    }}
                  >
                    Booking Details
                  </Text>
                </View>
                <View style={{ width: '50%' }}>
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
              </View>
          </View>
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
              {data.partner_id != 0 && (
                <View>
                  <View style={{ margin: 5, flexDirection: 'row' }}>
                    <View
                      style={{
                        width: '80%',
                        alignItems: 'center',
                        flexDirection: 'row',
                      }}
                    >
                      <Image
                        source={{ uri: img_url + data.partner.profile_picture }}
                        style={{ width: 50, height: 50 }}
                      />
                      <View style={{ margin: 2 }} />
                      <Text
                        style={{
                          fontFamily: bold,
                          color: COLORS.gray,
                          fontSize: 16,
                        }}
                      >
                        {data.partner.enterprise_detail}
                      </Text>
                    </View>
                    {data.status_id < 4 && (
                      <View
                        style={{
                          width: '20%',
                          alignItems: 'flex-end',
                          justifyContent: 'center',
                        }}
                      >
                        <TouchableOpacity
                          onPress={call.bind(
                            this,
                            data.partner.phone_with_code,
                          )}
                        >
                          <Icon
                            type={Icons.Feather}
                            name="phone-call"
                            color={colors.grey}
                            style={{ fontSize: 25 }}
                          />
                        </TouchableOpacity>
                      </View>
                    )}
                  </View>
                  <View style={{ margin: 5 }} />
                </View>
              )}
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
              {data.status_id < 3 && (
                <TouchableOpacity
                  onPress={change_status.bind(this, 'cancelled_by_customer')}
                  style={{
                    padding: 5,
                    width: '96%',
                    marginLeft: '2%',
                    marginRight: '2%',
                    backgroundColor: colors.error,
                    borderRadius: 5,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginTop: 20,
                  }}
                >
                  <Text
                    style={{
                      fontFamily: regular,
                      color: colors.theme_fg_three,
                      fontSize: 14,
                    }}
                  >
                    Cancel This Order
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </DropShadow>
          <View style={{ margin: 30 }} />
        </ScrollView>
      )}
      <TouchableOpacity
        onPress={handleBackButtonClick}
        style={{ position: 'absolute', top: 10, left: 10 }}
      >
        <Icon
          type={Icons.Feather}
          name="arrow-left"
          color={colors.theme_fg_three}
          style={{ fontSize: 30 }}
        />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.theme_bg_three,
  },
});

export default MyBookingDetails;
