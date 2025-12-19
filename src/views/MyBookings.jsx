import React, { useState, useEffect } from 'react';
import { StyleSheet, View, SafeAreaView, Text, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import * as colors from '../assets/css/Colors';
import Icon, { Icons } from '../components/Icons';
import { regular, bold, bookings_list, api_url, no_data, no_data_1 } from '../config/Constants';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import Loader from '../components/Loader';
import Moment from 'moment';
import { StatusBar } from '../components/StatusBar';
import DropShadow from "react-native-drop-shadow";
import NetInfo from "@react-native-community/netinfo";
import LottieView from 'lottie-react-native';
import { showError } from '../utils/Message';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import COLORS from '../components/Colors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


const MyBookings = () => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [order_list, setOrderList] = useState([]);

  const insets = useSafeAreaInsets();

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', async () => {
      get_booking_list();
    });
    return unsubscribe;

  }, []);

  useEffect(() => {
    const checkConnection = () => {
      NetInfo.fetch().then((state) => {
        if (!state.isConnected) {
          navigation.navigate("NoInternet");
        }
      });
    };

    checkConnection();

    const interval = setInterval(checkConnection, 5000); // 10 seconds

    return () => clearInterval(interval);
  }, []);


  const get_booking_list = async () => {
    setLoading(true);
    await axios({
      method: 'post',
      url: api_url + bookings_list,
      data: { customer_id: global.id }
    })
      .then(async response => {
        setLoading(false);
        console.log(response.data.result)
        setOrderList(response.data.result)
      })
      .catch(error => {
        setLoading(false);
        console.log(error)
        showError('Sorry something went wrong');
      });
  }

  const show_products = (items) => {
    if (items) {
      const list = JSON.parse(items);
      return list.map((data) => {
        return (
          <Text style={{ fontSize: 14, color: colors.theme_fg_two, fontFamily: bold, letterSpacing: 0.5, marginTop: 1 }}>* {data.service_name}</Text>
        )
      })
    }
  }

  const move_details = (data) => {
    navigation.navigate("MyBookingDetails", { data: data });
  }

  const get_status_foreground = (slug) => {
    if (slug == "error") {
      return { color: colors.error }
    } else if (slug == "warning") {
      return { color: colors.warning }
    } else {
      return { color: colors.success }
    }
  }

  const renderItem = ({ item }) => (
    <DropShadow
      style={{
        margin: 10,
        alignItems: 'center', justifyContent: 'center',
        shadowColor: "#000",
        elevation: 4,
        shadowOffset: {
          width: 0,
          height: 0,
        },
        shadowOpacity: 0.2,
        shadowRadius: 2,
      }}
    >
      <View style={{ margin: 0, backgroundColor: colors.theme_bg_three, borderRadius: 8 }}>
        <TouchableOpacity onPress={move_details.bind(this, item.id)} style={{ borderRadius: 8, padding: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Icon type={Icons.FontAwesome5} name="clipboard" style={{ fontSize: responsiveFontSize(2), color: colors.success }} />
            <View style={{ margin: 2 }} />
            <Text style={[{ fontSize: 11, fontFamily: regular,color:COLORS.darkGray }, get_status_foreground(item.status_type)]}>{item.status}</Text>
          </View>
          <View style={{ margin: 3 }} />
          <View style={{ flexDirection: 'row' }}>
            <View style={{ width: '80%' }}>
              {show_products(item.items)}
              <View style={{ margin: 4 }} />
              <Text style={{ fontSize: 12, color: colors.grey, fontFamily: regular }}>Booking Date - {Moment(item.booking_date).format('DD MMM-YY')} / {item.booking_time}</Text>
            </View>
            <View style={{ width: '20%', alignItems: 'center', justifyContent: 'center' }}>
              <Icon type={Icons.FontAwesome5} name="chevron-right" style={{ fontSize: 15, color: colors.theme_fg_two }} />
            </View>
          </View>
        </TouchableOpacity>
      </View>
    </DropShadow>
  );

  return (
    <SafeAreaView style={[styles.container,{marginBottom:insets.bottom,paddingTop:insets.top}]}>
      <StatusBar />
      <Loader visible={loading} />
      {order_list.length > 0 ?
        <ScrollView style={{ padding: 10 }} showsVerticalScrollIndicator={false}>
          <View style={{ margin: 6 }}>
            <Text style={{ fontFamily: bold, color: colors.theme_fg_two, fontSize: 20 }}>My Bookings</Text>
          </View>
          <FlatList
            data={order_list}
            renderItem={renderItem}
            keyExtractor={item => item.id}
          />
          <View style={{ margin: "11%" }} />
        </ScrollView>
        :
        <View style={{ width: '100%', height: '80%', alignItems: 'center', justifyContent: 'center', }}>
          <LottieView
            style={styles.lottie}
            speed={0.8}
            source={no_data_1} // Replace with your Lottie file path
            autoPlay
            loop
          />
          <Text style={{ fontFamily: bold, color: colors.theme_fg_two, fontSize: 20, textAlign: 'center' }}>No bookings done yet...</Text>
        </View>
      }
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    backgroundColor: colors.bg_grey,
  },
  lottie: {
    height: 400,
    width: 350,
  },
  pre_style8: {
    height: 70,
    width: 70
  },
  pre_style9: {
    flex: 1,
    width: undefined,
    height: undefined,
    borderRadius: 10
  },
});

export default MyBookings;