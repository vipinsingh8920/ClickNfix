import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Image,
  View,
  SafeAreaView,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import * as colors from '../assets/css/Colors';
import {
  bold,
  regular,
  discount,
  img_url,
  service_get_tax,
  api_url,
  service_place_order,
  promo_apply,
  month_name,
  time_slots,
} from '../config/Constants';
import { useNavigation } from '@react-navigation/native';
import Icon, { Icons } from '../components/Icons';
import { connect, useDispatch, useSelector } from 'react-redux';
import {
  serviceUpdatePromo,
  serviceCalculateTotal,
  serviceAddToCart,
  serviceUpdateSubtotal,
  serviceUpdateTaxList,
  serviceUpdatePickupType,
  serviceCategoryId,
} from '../actions/ServiceOrderActions';
import axios from 'axios';
import Loader from '../components/Loader';
import DateTimePicker from '@react-native-community/datetimepicker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import UIStepper from 'react-native-ui-stepper';
import { StatusBar } from '../components/StatusBar';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
import CustomHeader from '../components/CustomHeader';
import { showError } from '../utils/Message';
import COLORS from '../components/Colors';
import { post } from '../components/axios';
import { updateBookingDate, updateBookingTime } from '../actions/DateTime';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ServiceCart = props => {
  const navigation = useNavigation();
  const [pickup_type, setPickupType] = useState(1);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [date, setDate] = useState(undefined);
  const [time, setTime] = useState(undefined);
  const [defaultDate, setDefaultDate] = useState(new Date(1598051730000));
  const [mode, setMode] = useState('time');
  const [slots, setSlots] = useState([]);
  const [dates, setDateList] = useState([]);
  const [view_value, setViewValue] = useState(true);

  const dispatch = useDispatch();
  const insets=useSafeAreaInsets();

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', async () => {
      await get_dates();
      await getTaxList();
    });
    serviceUpdatePickupType(1);
    return unsubscribe;
  }, []);

  const getTaxList = async () => {
    setLoading(true);
    await axios({
      method: 'post',
      url: api_url + service_get_tax,
    })
      .then(async response => {
        setLoading(false);
        await props.serviceUpdateTaxList(response.data.result);
        props.serviceCalculateTotal();
      })
      .catch(error => {
        setLoading(false);
        showError('Sorry something went wrong');
      });
  };

  const get_dates = async () => {
    let dates = [];
    for (let i = 0; i < 7; i++) {
      if (i == 0) {
        let today = new Date();
        dates[i] =
          today.getFullYear() +
          '-' +
          (today.getMonth() + 1) +
          '-' +
          today.getDate();
      } else {
        let today = new Date();
        let new_date = new Date(
          today.getFullYear(),
          today.getMonth(),
          today.getDate() + i,
        );
        dates[i] =
          new_date.getFullYear() +
          '-' +
          (new_date.getMonth() + 1) +
          '-' +
          new_date.getDate();
      }
    }
    setDateList(dates);
    setDate(dates[0]);
    await get_time(dates[0]);
  };

  const get_time = async date => {
    await axios({
      method: 'post',
      url: api_url + time_slots,
      data: { date: date, service_category_id: props.service_category_id },
    })
      .then(async response => {
        setSlots(response.data.result);
        setTime(response.data.result[0].value);
        show_slots();
      })
      .catch(error => {
        showError('No time slots available');
      });
  };

  const onChange = async (event, selectedTime) => {
    setShow(false);
    let hours = await selectedTime.getHours(),
      minutes = await selectedTime.getMinutes(),
      seconds = await selectedTime.getSeconds();
    let time = (await hours) + ':' + minutes + ':' + seconds;
    setDefaultDate(selectedTime);
    setTime(time);
    dispatch(updateBookingTime(time));
  };

  const booking_date = useSelector(state => state.dateTime.bookingDate);
  const booking_time = useSelector(state => state.dateTime.bookingTime);

  console.log('ffff', booking_date, booking_time);
  // const change_date = (date) => {
  //   setDate(date);
  //   get_time(date);
  // };

  const change_date = date => {
    setDate(date);
    dispatch(updateBookingDate(date));
    get_time(date);
  };

  // const change_time = (time) => {
  //   setTime(time);
  // };

  const change_time = time => {
    setTime(time);
    dispatch(updateBookingTime(time));
  };

  const show_dates = () => {
    return dates.map(data => {
      let temp = data.split('-');
      let cur_date = temp[2];
      let month = month_name[temp[1] - 1];
      return (
        <TouchableOpacity
          onPress={change_date.bind(this, data)}
          style={
            data == booking_date ? styles.active_badge : styles.in_active_badge
          }
        >
          <Text
            style={
              data == booking_date ? styles.active_text : styles.in_active_text
            }
          >
            {cur_date}
          </Text>
          <View style={{ margin: 1 }} />
          <Text
            style={
              data == booking_date ? styles.active_text : styles.in_active_text
            }
          >
            {month}
          </Text>
        </TouchableOpacity>
      );
    });
  };

  const show_slots = () => {
    return slots.map(data => {
      return (
        <TouchableOpacity
          onPress={change_time.bind(this, data['value'])}
          style={
            data['value'] == booking_time
              ? styles.active_time_badge
              : styles.in_active_time_badge
          }
        >
          <Text
            style={
              data['value'] == booking_time
                ? styles.active_time_text
                : styles.in_active_time_text
            }
          >
            {data['key']}
          </Text>
        </TouchableOpacity>
      );
    });
  };

  const add_to_cart = async (
    qty,
    item_id,
    item_name,
    price,
    item_image,
    service_duration,
    id,
  ) => {
    console.log(
      qty +
        '-' +
        item_id +
        '-' +
        item_name +
        '-' +
        price +
        '-' +
        item_image +
        '-' +
        service_duration +
        '-' +
        id,
    );
    let cart_items = await props.cart_items;
    let old_item_details = await cart_items[
      props.cart_items.findIndex(x => x.product_id == id)
    ];
    let sub_total = parseFloat(props.sub_total);
    let total_price = parseFloat(qty * price);

    if (old_item_details != undefined && total_price > 0) {
      console.log(old_item_details);
      let final_price =
        parseFloat(total_price) - parseFloat(old_item_details.marked_price);
      sub_total = parseFloat(sub_total) + parseFloat(final_price);
    } else if (total_price > 0) {
      let final_price = parseFloat(qty * price);
      sub_total = parseFloat(sub_total) + parseFloat(final_price);
    }
    if (qty > 0) {
      let item = {
        product_id: id,
        service_name: item_name,
        service_category_id: item_id,
        service_duration: service_duration,
        qty: qty,
        price_per_item: parseFloat(price),
        marked_price: parseFloat(qty * price),
        service_image: item_image,
      };
      console.log(JSON.stringify(item) + 'item');
      cart_items[props.cart_items.findIndex(x => x.product_id == id)] = item;
      console.log(JSON.stringify(cart_items) + 'add');
      const st_items = cart_items.filter(el => Object.keys(el).length);
      await store_data(st_items, sub_total.toFixed(2));
      await props.serviceAddToCart(st_items);
      await props.serviceUpdateSubtotal(sub_total.toFixed(2));
      props.serviceCalculateTotal();
      await props.serviceCategoryId(item_id);
    } else {
      delete cart_items[props.cart_items.findIndex(x => x.product_id == id)];
      console.log(JSON.stringify(cart_items) + 'delete');
      const st_items = cart_items.filter(el => Object.keys(el).length);
      sub_total = parseFloat(sub_total) - parseFloat(price);
      await store_data(st_items, sub_total.toFixed(2));
      await props.serviceAddToCart(st_items);
      await props.serviceUpdateSubtotal(sub_total);
      props.serviceCalculateTotal();
      await props.serviceCategoryId(item_id);
      if (sub_total == 0) {
        await navigation.goBack();
      }
    }
  };

  const store_data = async (cart_items, sub_total) => {
    try {
      await AsyncStorage.setItem('cart_items', JSON.stringify(cart_items));
      await AsyncStorage.setItem('sub_total', sub_total.toString());
    } catch (e) {
      showError(e);
    }
  };

  const place_order = async () => {
    let data = {
      customer_id: global.id,
      total: props.total,
      discount: props.discount,
      delivery_charge: props.delivery_charge,
      promo_id: props.promo ? props.promo.id : 0,
      sub_total: props.sub_total,
      address_id: props.address.id,
      tax: props.tax,
      items: JSON.stringify(Object.values(props.cart_items)),
      // booking_date:date,
      // booking_time:time,
      booking_date: booking_date,
      booking_time: booking_time,
      service_category_id: props.service_category_id,
    };
    try {
      setLoading(true);
      const result = await post('customer/place_service_order', data);
      setLoading(false);
      //navigation.navigate("PaymentMethods", { paymentUrl:result.data.payment_url,route:service_place_order,from:'service_cart' });
      navigation.navigate('PaymentMethods', {
        type: 0,
        amount: props.total,
        data: data,
        route: service_place_order,
        from: 'service_cart',
        paymentUrl: result.data.payment_url,
        serviceId: result.data.data.id,
      });
    } catch (error) {
      console.warn(error);
    }
  };

  const promo_code = () => {
    navigation.navigate('ServicePromoCode');
  };

  const change_address = () => {
    navigation.navigate('AddressList', { from: 'cart' });
  };

  const hapticFeedback = () => {
    ReactNativeHapticFeedback.trigger('impactHeavy', {
      enableVibrateFallback: true,
      ignoreAndroidSystemSettings: false,
    });
  };

  return (
    <SafeAreaView style={[styles.container,{marginBottom:insets.bottom,paddingTop:insets.top}]}>
      <StatusBar />
      <CustomHeader title="Cart" onBackPress={() => navigation.goBack()} />
      <Loader visible={loading} />
      <ScrollView style={{ padding: 10 }} showsVerticalScrollIndicator={false}>
        <View style={{ width: '100%', flexDirection: 'row' }}>
          <Text
            style={{
              fontSize: 16,
              color: colors.theme_fg_two,
              fontFamily: bold,
            }}
          >
            Your Items
          </Text>
          <View style={{ margin: 3 }} />
          <Icon
            type={Icons.Ionicons}
            name="cart"
            style={{ fontSize: 20, color: colors.theme_fg_two }}
          />
        </View>
        <View style={{ margin: 10 }} />
        {props.cart_items.map((row, index) => (
          <View
            style={{
              paddingBottom: 20,
              padding: 10,
              flexDirection: 'row',
              width: '100%',
            }}
          >
            <View
              style={{
                width: '20%',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'flex-start',
              }}
            >
              <View style={{ height: 40, width: 40 }}>
                <Image
                  style={{ height: undefined, width: undefined, flex: 1 }}
                  source={{ uri: img_url + row.service_image }}
                />
              </View>
            </View>
            <View
              style={{
                width: '50%',
                alignItems: 'flex-start',
                justifyContent: 'center',
              }}
            >
              <Text
                style={{ color: colors.grey, fontFamily: bold, fontSize: 14 }}
              >
                {row.service_name}
              </Text>
              <View style={{ margin: 2 }} />
              <View style={{ flexDirection: 'row', width: '55%' }}>
                <View style={{ flexDirection: 'row', width: '100%' }}>
                  <Text
                    style={{
                      color: colors.theme_fg_two,
                      fontFamily: regular,
                      fontSize: 12,
                    }}
                  >
                    {global.currency}
                    {row.price_per_item} X {row.qty}
                  </Text>
                </View>
                <View style={{ flexDirection: 'row', width: '100%' }}>
                  <Text
                    style={{
                      color: colors.theme_fg_two,
                      fontFamily: regular,
                      fontSize: 12,
                    }}
                  >
                    {global.currency}
                    {row.marked_price}
                  </Text>
                </View>
              </View>
            </View>
            <View style={{ margin: 2 }} />
            <View
              style={{
                width: '30%',
                alignItems: 'flex-end',
                justifyContent: 'center',
              }}
            >
              <View
                style={{
                  borderWidth: 1,
                  borderColor: colors.theme_fg,
                  borderRadius: 10,
                  padding: 4,
                }}
              >
                <UIStepper
                  displayValue={view_value}
                  tintColor={colors.theme_fg}
                  width={80}
                  height={20}
                  imageWidth={10}
                  fontFamily={bold}
                  textColor={colors.theme_fg}
                  borderColor={colors.theme_fg_three}
                  fontSize={14}
                  initialValue={
                    props.cart_items[
                      props.cart_items.findIndex(
                        x => x.product_id == row.product_id,
                      )
                    ]
                      ? props.cart_items[
                          props.cart_items.findIndex(
                            x => x.product_id == row.product_id,
                          )
                        ].qty
                      : 0
                  }
                  value={
                    props.cart_items[
                      props.cart_items.findIndex(
                        x => x.product_id == row.product_id,
                      )
                    ]
                      ? props.cart_items[
                          props.cart_items.findIndex(
                            x => x.product_id == row.product_id,
                          )
                        ].qty
                      : 0
                  }
                  onValueChange={value => {
                    hapticFeedback();
                    add_to_cart(
                      value,
                      row.service_category_id,
                      row.service_name,
                      row.price_per_item,
                      row.service_image,
                      row.service_duration,
                      row.product_id,
                    );
                  }}
                />
              </View>
            </View>
          </View>
        ))}
        {!props.promo ? (
          <View
            style={{
              width: '100%',
              flexDirection: 'row',
              borderWidth: 1,
              borderColor: colors.light_blue,
              backgroundColor: colors.light_blue,
              borderRadius: 15,
              padding: 15,
            }}
          >
            <View
              style={{
                width: '20%',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'flex-start',
              }}
            >
              <View style={{ height: 50, width: 50 }}>
                <Image
                  style={{ height: undefined, width: undefined, flex: 1 }}
                  source={discount}
                />
              </View>
            </View>
            <View
              style={{
                width: '55%',
                alignItems: 'flex-start',
                justifyContent: 'center',
              }}
            >
              <Text
                style={{
                  color: colors.theme_fg,
                  fontFamily: bold,
                  fontSize: 15,
                }}
              >
                Apply Coupon Code
              </Text>
              <View style={{ margin: 2 }} />
              <Text
                style={{
                  color: colors.grey,
                  fontFamily: regular,
                  fontSize: 12,
                }}
              >
                Unlock offers with coupon codes
              </Text>
            </View>
            <TouchableOpacity
              onPress={promo_code}
              style={{
                width: '25%',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text
                style={{
                  color: colors.theme_fg,
                  fontFamily: bold,
                  fontSize: 14,
                }}
              >
                APPLIED
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View
            style={{
              width: '100%',
              flexDirection: 'row',
              borderWidth: 1,
              borderColor: colors.light_blue,
              backgroundColor: colors.light_blue,
              borderRadius: 15,
              padding: 15,
            }}
          >
            <View
              style={{
                width: '20%',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'flex-start',
              }}
            >
              <View style={{ height: 50, width: 50 }}>
                <Image
                  style={{ height: undefined, width: undefined, flex: 1 }}
                  source={promo_apply}
                />
              </View>
            </View>
            <View
              style={{
                width: '55%',
                alignItems: 'flex-start',
                justifyContent: 'center',
              }}
            >
              <Text
                style={{
                  color: colors.success,
                  fontFamily: bold,
                  fontSize: 14,
                }}
              >
                Code {props.promo.promo_code} applied!
              </Text>
              <View style={{ margin: 2 }} />
              <Text
                style={{
                  color: colors.grey,
                  fontFamily: regular,
                  fontSize: 12,
                }}
              >
                {props.promo.description}
              </Text>
            </View>
            <TouchableOpacity
              onPress={promo_code}
              style={{
                width: '25%',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text
                style={{
                  color: colors.theme_fg,
                  fontFamily: bold,
                  fontSize: 14,
                }}
              >
                CHANGE
              </Text>
            </TouchableOpacity>
          </View>
        )}
        <View style={{ margin: 10 }} />
        <Text
          style={{ fontSize: 16, color: colors.theme_fg_two, fontFamily: bold }}
        >
          Select date and time
        </Text>
        <View style={{ margin: 5 }} />
        <View style={{ flexDirection: 'row', marginTop: 10 }}>
          <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
            {show_dates()}
          </ScrollView>
        </View>
        <View style={{ flexDirection: 'row', marginTop: 20 }}>
          <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
            {show_slots()}
          </ScrollView>
        </View>
        <View style={{ margin: 10 }} />
        <View>
          {show && (
            <DateTimePicker
              testID="dateTimePicker"
              mode="time"
              value={defaultDate}
              mode={mode}
              is24Hour={true}
              display="default"
              onChange={onChange}
            />
          )}
        </View>
        <Text
          style={{ fontSize: 16, color: colors.theme_fg_two, fontFamily: bold }}
        >
          Order Summary
        </Text>
        <View style={{ margin: 5 }} />
        <View style={{ padding: 10 }}>
          <View style={{ width: '100%', flexDirection: 'row' }}>
            <View
              style={{
                width: '50%',
                alignItems: 'flex-start',
                justifyContent: 'center',
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  color: colors.grey,
                  fontFamily: regular,
                }}
              >
                Sub Total
              </Text>
            </View>
            <View
              style={{
                width: '50%',
                alignItems: 'flex-end',
                justifyContent: 'center',
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  color: colors.grey,
                  fontFamily: regular,
                }}
              >
                {global.currency}
                {props.sub_total}
              </Text>
            </View>
          </View>
          <View style={{ margin: 10 }} />
          <View style={{ width: '100%', flexDirection: 'row' }}>
            <View
              style={{
                width: '50%',
                alignItems: 'flex-start',
                justifyContent: 'center',
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  color: colors.grey,
                  fontFamily: regular,
                }}
              >
                Discount
              </Text>
            </View>
            <View
              style={{
                width: '50%',
                alignItems: 'flex-end',
                justifyContent: 'center',
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  color: colors.grey,
                  fontFamily: regular,
                }}
              >
                -{global.currency}
                {props.discount}
              </Text>
            </View>
          </View>
          <View style={{ margin: 10 }} />
          <View style={{ width: '100%', flexDirection: 'row' }}>
            <View
              style={{
                width: '50%',
                alignItems: 'flex-start',
                justifyContent: 'center',
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  color: colors.grey,
                  fontFamily: regular,
                }}
              >
                Convenience Fee
              </Text>
            </View>
            <View
              style={{
                width: '50%',
                alignItems: 'flex-end',
                justifyContent: 'center',
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  color: colors.grey,
                  fontFamily: regular,
                }}
              >
                {global.currency}
                {props.delivery_charge}
              </Text>
            </View>
          </View>
          <View style={{ margin: 10 }} />
          <View style={{ width: '100%', flexDirection: 'row' }}>
            <View
              style={{
                width: '50%',
                alignItems: 'flex-start',
                justifyContent: 'center',
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  color: colors.grey,
                  fontFamily: regular,
                }}
              >
                Tax
              </Text>
            </View>
            <View
              style={{
                width: '50%',
                alignItems: 'flex-end',
                justifyContent: 'center',
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  color: colors.grey,
                  fontFamily: regular,
                }}
              >
                {global.currency}
                {props.tax}
              </Text>
            </View>
          </View>
          <View style={{ margin: 10 }} />
          <View
            style={{ borderBottomWidth: 1, borderColor: colors.light_grey }}
          />
          <View style={{ margin: 10 }} />
          <View style={{ width: '100%', flexDirection: 'row' }}>
            <View
              style={{
                width: '50%',
                alignItems: 'flex-start',
                justifyContent: 'center',
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  color: colors.theme_fg_two,
                  fontFamily: bold,
                }}
              >
                Grand Total
              </Text>
            </View>
            <View
              style={{
                width: '50%',
                alignItems: 'flex-end',
                justifyContent: 'center',
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  color: colors.theme_fg_two,
                  fontFamily: bold,
                }}
              >
                {global.currency}
                {props.total}
              </Text>
            </View>
          </View>
          <View style={{ margin: 10 }} />
          <View
            style={{ borderBottomWidth: 1, borderColor: colors.light_grey }}
          />
          <View style={{ margin: 5 }} />
        </View>
        <View style={{ margin: 10 }} />
        {props.address && (
          <View
            style={{
              width: '100%',
              flexDirection: 'row',
              borderWidth: 1,
              borderColor: colors.light_blue,
              backgroundColor: colors.light_blue,
              borderRadius: 15,
              padding: 15,
            }}
          >
            <View
              style={{
                width: '15%',
                justifyContent: 'center',
                alignItems: 'flex-start',
              }}
            >
              <Icon
                type={Icons.Ionicons}
                name="location"
                style={{ fontSize: 30, color: colors.theme_fg }}
              />
            </View>
            <View
              style={{
                width: '65%',
                justifyContent: 'flex-start',
                alignItems: 'flex-start',
              }}
            >
              <Text
                numberOfLines={2}
                ellipsizeMode="tail"
                style={{
                  fontFamily: regular,
                  fontSize: 12,
                  color: colors.theme_fg_two,
                }}
              >
                {props.address.address}
              </Text>
            </View>
            <View
              style={{
                width: '20%',
                justifyContent: 'center',
                alignItems: 'flex-end',
              }}
            >
              <TouchableOpacity onPress={change_address}>
                <Text
                  style={{
                    color: colors.theme_fg,
                    fontFamily: bold,
                    fontSize: 12,
                  }}
                >
                  CHANGE
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        <View style={{ margin: 50 }} />
      </ScrollView>

      {/*<View style={{ padding:10 }}>
          <CardView
            cardElevation={2}
            cardMaxElevation={5}
            cornerRadius={10}>
            <TouchableOpacity onPress={showDatepicker} style={{ width:'100%', flexDirection:'row',borderWidth:1,borderColor:colors.light_blue, backgroundColor:colors.light_blue, borderRadius:10, padding:10}}>
              <View style={{ width:'100%', alignItems:'center', justifyContent:'center', flexDirection:'row'}}>
                <Icon type={Icons.Ionicons} name="today" style={{ fontSize:20, color:colors.theme_fg }} />
                <View style={{ margin:3 }} />
                <Text style={{ color:colors.theme_fg, fontFamily:bold, fontSize:14}}>Choose Expected Delivery Date</Text>
              </View>
            </TouchableOpacity>
          </CardView>
        </View>
        <View>
          {show && (
            <DateTimePicker
              testID="dateTimePicker"
              value={date}
              mode={mode}
              is24Hour={true}
              display="default"
              onChange={onChange}
            />
          )}
        </View>*/}

      {props.address ? (
        <TouchableOpacity
          activeOpacity={1}
          onPress={place_order}
          style={{
            height: 40,
            position: 'absolute',
            bottom: 10,
            width: '100%',
            backgroundColor: colors.theme_bg,
            padding: 10,
            alignItems: 'center',
            justifyContent: 'center',
            width: '90%',
            marginLeft: '5%',
            borderRadius: 10,
          }}
        >
          <Text style={{ fontFamily: bold, color: COLORS.white, fontSize: 16 }}>
            Place Order
          </Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          activeOpacity={1}
          onPress={change_address}
          style={{
            height: 40,
            position: 'absolute',
            bottom: 10,
            width: '100%',
            backgroundColor: colors.theme_bg,
            padding: 10,
            alignItems: 'center',
            justifyContent: 'center',
            width: '90%',
            marginLeft: '5%',
            borderRadius: 10,
          }}
        >
          <Text
            style={{
              fontFamily: bold,
              color: colors.theme_fg_three,
              fontSize: 16,
            }}
          >
            Select Address
          </Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.theme_fg_three,
  },
  in_active_badge: {
    borderWidth: 1,
    borderColor: colors.light_grey,
    backgroundColor: colors.theme_fg_three,
    padding: 5,
    width: 60,
    height: 60,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  in_active_time_badge: {
    borderWidth: 1,
    borderColor: colors.light_grey,
    backgroundColor: colors.theme_fg_three,
    padding: 5,
    width: 100,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  active_badge: {
    borderWidth: 1,
    borderColor: colors.theme_bg,
    backgroundColor: colors.theme_bg,
    padding: 5,
    width: 60,
    height: 60,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  active_time_badge: {
    borderWidth: 1,
    borderColor: colors.theme_bg,
    backgroundColor: colors.theme_bg,
    padding: 5,
    width: 100,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  in_active_text: {
    fontSize: 12,
    color: colors.theme_fg_two,
    fontFamily: bold,
  },
  in_active_time_text: {
    fontSize: 12,
    color: colors.theme_fg_two,
    fontFamily: bold,
  },
  active_text: {
    fontSize: 12,
    color: colors.theme_fg_three,
    fontFamily: bold,
  },
  active_time_text: {
    fontSize: 12,
    color: colors.theme_fg_three,
    fontFamily: bold,
  },
});

function mapStateToProps(state) {
  return {
    cart_items: state.service_order.cart_items,
    cart_count: state.service_order.cart_count,
    sub_total: state.service_order.sub_total,
    promo: state.service_order.promo,
    discount: state.service_order.discount,
    total: state.service_order.total,
    tax: state.service_order.tax,
    delivery_charge: state.service_order.delivery_charge,
    address: state.current_location.address,
    service_category_id: state.service_order.service_category_id,
  };
}

const mapDispatchToProps = dispatch => ({
  serviceAddToCart: data => dispatch(serviceAddToCart(data)),
  serviceUpdateSubtotal: data => dispatch(serviceUpdateSubtotal(data)),
  serviceUpdatePromo: data => dispatch(serviceUpdatePromo(data)),
  serviceCalculateTotal: () => dispatch(serviceCalculateTotal()),
  serviceUpdateTaxList: data => dispatch(serviceUpdateTaxList(data)),
  serviceUpdatePickupType: data => dispatch(serviceUpdatePickupType(data)),
  serviceCategoryId: data => dispatch(serviceCategoryId(data)),
});

export default connect(mapStateToProps, mapDispatchToProps)(ServiceCart);
