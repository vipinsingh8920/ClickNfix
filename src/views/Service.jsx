import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  SafeAreaView,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import * as colors from '../assets/css/Colors';
import {
  regular,
  img_url,
  bold,
  api_url,
  list_service,
} from '../config/Constants';
import { useNavigation, useRoute } from '@react-navigation/native';
import axios from 'axios';
import Loader from '../components/Loader';
import { connect } from 'react-redux';
import {
  serviceReset,
  serviceType,
  serviceCalculateTotal,
  serviceAddToCart,
  serviceUpdateSubtotal,
  serviceUpdateServiceId,
  serviceCategoryId,
} from '../actions/ServiceOrderActions';
import Icon, { Icons } from '../components/Icons';
import UIStepper from 'react-native-ui-stepper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from '../components/StatusBar';
import DropShadow from 'react-native-drop-shadow';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
import CustomHeader from '../components/CustomHeader';
import { showError } from '../utils/Message';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import COLORS from '../components/Colors';
import { formatCurrency } from '../utils/formatCurrency';
import { UcWords } from '../utils/UcWords';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


const Service = props => {
  const navigation = useNavigation();
  const route = useRoute();
  const [data, setData] = useState(route.params.data);

  const [loading, setLoading] = useState(false);
  const [service_list, setServiceList] = useState([]);
  const [vendorDetail, setVendorDetail] = useState([]);
  const [service_type_id, setserviceTypeId] = useState(
    route.params.data.service_type_id,
  );
  const [view_value, setViewValue] = useState(true);

  const insets=useSafeAreaInsets();

  useEffect(() => {
    get_service_list();
  }, []);

  const get_service_list = async search => {
    setLoading(true);
    await axios({
      method: 'post',
      url: api_url + list_service,
      data: {
        category_id: data.id,
        customer_id: global.id,
        vendorId: data.user_id,
      },
    })
      .then(async response => {
        setLoading(false);
        setServiceList(response.data.result);
        setVendorDetail(response.data.vendorDetail);
      })
      .catch(error => {
        setLoading(false);
        showError('Sorry something went wrong');
      });
  };

  const check_service_type = async item_id => {
    if (
      props.service_category_id == item_id ||
      props.service_category_id == undefined
    ) {
      props.serviceCategoryId(item_id);
      setViewValue(true);
      return true;
    } else {
      setViewValue(false);
      Alert.alert(
        'Reset !',
        'You are adding services from another service type. Can we remove existing services from cart?',
        [
          {
            text: 'Cancel',
            onPress: () => {
              return false;
            },
            style: 'cancel',
          },
          {
            text: 'OK',
            onPress: async () => {
              await props.serviceReset();
              setViewValue(false);
              await props.serviceCategoryId(item_id);
              showError('Now you can add services');
              return true;
            },
          },
        ],
        { cancelable: false },
      );
    }
  };

  const navigate_service_details = item => {
    navigation.navigate('ServiceDetails', {
      item: item,
      title: item.service_name,
      service_type_id: route.params.data.service_type_id,
      serviceBanner: img_url + data.banner_image,
      vendorDetail: vendorDetail,
    });
  };

  const view_cart = () => {
    if (!global.id) {
      Alert.alert('Login required', 'Please log in to continue your booking!', [
        {
          text: 'OK',
          onPress: () => navigation.navigate('CheckPhone'),
        },
      ]);
    } else {
      navigation.navigate('ServiceCart');
    }
  };

  const service_details = item => {
    return item.map((data, index) => {
      return (
        <View key={index} style={styles.includeItem}>
          <Icon
            type={Icons.Ionicons}
            name="checkmark-circle"
            style={{ fontSize: responsiveFontSize(2), color: COLORS.green }}
          />
          <Text style={styles.includeText}>{data.title}</Text>
        </View>
      );
    });
  };

  const convertMinsToTime = mins => {
    let hours = Math.floor(mins / 60);
    let minutes = mins % 60;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    if (hours < 1) {
      return `${minutes} mins`;
    } else {
      if (minutes != 0) {
        return `${hours}hr : ${minutes} mins`;
      } else {
        return `${hours}hr`;
      }
    }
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
    console.log({
      qty,
      item_id,
      item_name,
      price,
      item_image,
      service_duration,
      id,
    });
    if (check_service_type(item_id)) {
      let cart_items = await props.cart_items;
      let old_item_details = await cart_items[
        props.cart_items.findIndex(x => x.product_id == id)
      ];
      let sub_total = parseFloat(props.sub_total);
      let total_price = parseFloat(qty * price);

      if (old_item_details != undefined && total_price > 0) {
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
        if (old_item_details != undefined) {
          cart_items[props.cart_items.findIndex(x => x.product_id == id)] =
            item;
        } else {
          await cart_items.push(item);
        }

        const st_items = cart_items.filter(el => Object.keys(el).length);
        await store_data(st_items, sub_total.toFixed(2), service_type_id);
        await props.serviceAddToCart(st_items);
        await props.serviceUpdateSubtotal(sub_total.toFixed(2));
        await props.serviceType(service_type_id);
        await props.serviceCategoryId(item_id);
      } else {
        delete cart_items[props.cart_items.findIndex(x => x.product_id == id)];
        const st_items = cart_items.filter(el => Object.keys(el).length);
        sub_total = parseFloat(sub_total) - parseFloat(price);
        await store_data(st_items, sub_total.toFixed(2), service_type_id);
        await props.serviceAddToCart(st_items);
        await props.serviceUpdateSubtotal(sub_total);
        await props.serviceCategoryId(item_id);
      }
    }
  };

  const store_data = async (cart_items, sub_total, service_type_id) => {
    try {
      await AsyncStorage.setItem('cart_items', JSON.stringify(cart_items));
      await AsyncStorage.setItem('sub_total', sub_total.toString());
      await AsyncStorage.setItem('service_type_id', service_type_id.toString());
    } catch (e) {
      showError('check', e);
    }
  };

  const hapticFeedback = () => {
    ReactNativeHapticFeedback.trigger('impactHeavy', {
      enableVibrateFallback: true,
      ignoreAndroidSystemSettings: false,
    });
  };

  // const show_service_list = () => {
  //   return service_list.map(item => {
  //     return (
  //       <TouchableOpacity
  //         onPress={navigate_service_details.bind(this, item)}
  //         activeOpacity={1}
  //       >
  //         <View style={styles.serviceCard}>
  //           <View style={{ flexDirection: 'row' }}>
  //             <View style={styles.serviceDetails}>
  //               <Text style={styles.serviceName}>
  //                 {UcWords(item.service_name)}
  //               </Text>
  //               <View style={styles.includeList}>
  //                 {service_details(item.service_includes)}
  //               </View>
  //               <View style={{ flexDirection: 'row', alignItems: 'center' }}>
  //                 {/* <Text style={{ fontSize:12,textDecorationLine: 'line-through', fontFamily:regular, color:colors.grey}}>{global.currency}{item.actual_price}</Text> */}
  //                 <View style={{ margin: 6 }} />
  //                 <Text style={[styles.price, { marginRight: 4 }]}>
  //                   Per hour {formatCurrency(item.marked_price, 'EUR')}
  //                 </Text>
  //               </View>
  //             </View>

  //             <View style={{ width: '30%' }}>
  //               <View
  //                 style={{
  //                   flexDirection: 'row',
  //                   alignItems: 'center',
  //                   justifyContent: 'center',
  //                 }}
  //               >
  //                 <Image
  //                   source={{ uri: img_url + item.service_image }}
  //                   style={styles.thumbnail}
  //                 />
  //               </View>
  //               <View style={{ margin: 3 }} />
  //               {props.cart_count != undefined ? (
  //                 <View
  //                   style={{
  //                     borderWidth: 1,
  //                     borderColor: colors.theme_fg,
  //                     borderRadius: 10,
  //                     padding: 4,
  //                     alignItems: 'center',
  //                     justifyContent: 'center',
  //                   }}
  //                 >
  //                   <UIStepper
  //                     displayValue={view_value}
  //                     tintColor={colors.theme_fg}
  //                     width={80}
  //                     height={20}
  //                     imageWidth={10}
  //                     // onPress={hapticFeedback}
  //                     fontFamily={bold}
  //                     textColor={colors.theme_fg}
  //                     borderColor={colors.theme_fg_three}
  //                     fontSize={14}
  //                     initialValue={
  //                       props.cart_items[
  //                         props.cart_items.findIndex(
  //                           x => x.product_id == item.id,
  //                         )
  //                       ]
  //                         ? props.cart_items[
  //                             props.cart_items.findIndex(
  //                               x => x.product_id == item.id,
  //                             )
  //                           ].qty
  //                         : 0
  //                     }
  //                     value={
  //                       props.cart_items[
  //                         props.cart_items.findIndex(
  //                           x => x.product_id == item.id,
  //                         )
  //                       ]
  //                         ? props.cart_items[
  //                             props.cart_items.findIndex(
  //                               x => x.product_id == item.id,
  //                             )
  //                           ].qty
  //                         : 0
  //                     }
  //                     onValueChange={value => {
  //                       hapticFeedback();
  //                       add_to_cart(
  //                         value,
  //                         item.service_category_id,
  //                         item.service_name,
  //                         item.marked_price,
  //                         item.service_image,
  //                         item.service_duration,
  //                         item.id,
  //                       );
  //                     }}
  //                   />
  //                 </View>
  //               ) : (
  //                 <TouchableOpacity
  //                   onPress={() => {
  //                     hapticFeedback();
  //                     add_to_cart(
  //                       1,
  //                       item.service_category_id,
  //                       item.service_name,
  //                       item.marked_price,
  //                       item.service_image,
  //                       item.service_duration,
  //                       item.id,
  //                     );
  //                   }}
  //                   activeOpacity={1}
  //                   style={{
  //                     borderWidth: 1,
  //                     borderColor: colors.theme_fg,
  //                     borderRadius: 10,
  //                     padding: 4,
  //                     alignItems: 'center',
  //                     justifyContent: 'center',
  //                   }}
  //                 >
  //                   <Text
  //                     style={{
  //                       fontFamily: bold,
  //                       fontSize: 14,
  //                       color: colors.theme_bg,
  //                     }}
  //                   >
  //                     Add
  //                   </Text>
  //                 </TouchableOpacity>
  //               )}
  //               {/* <View style={{ margin:3 }}/>
  //                         <View style={{ flexDirection:'row', alignItems:'center', justifyContent:'center'}}>
  //                           <Icon type={Icons.Entypo} name="back-in-time" style={{ fontSize:18, color:colors.theme_fg_two}} />
  //                           <View style={{ margin:2}}/>
  //                           <Text style={{ fontSize:13, fontFamily:regular, color:colors.theme_fg_two}}>{convertMinsToTime(item.service_duration)}</Text>
  //                         </View> */}
  //             </View>
  //           </View>
  //         </View>
  //       </TouchableOpacity>
  //     );
  //   });
  // };

  const show_service_list = () => {
    return service_list.map(item => {
      // find cart item
      const cartItem = props.cart_items.find(x => x.product_id == item.id);
      const quantity = cartItem ? cartItem.qty : 0;

      return (
        <TouchableOpacity
          onPress={navigate_service_details.bind(this, item)}
          activeOpacity={1}
          key={item.id}
        >
          <View style={styles.serviceCard}>
            <View style={{ flexDirection: 'row' }}>
              {/* LEFT SIDE — Service details */}
              <View style={styles.serviceDetails}>
                <Text style={styles.serviceName}>
                  {UcWords(item.service_name)}
                </Text>

                <View style={styles.includeList}>
                  {service_details(item.service_includes)}
                </View>

                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{ margin: 6 }} />
                  <Text style={[styles.price, { marginRight: 4 }]}>
                    Per hour {formatCurrency(item.marked_price, 'EUR')}
                  </Text>
                </View>
              </View>

              {/* RIGHT SIDE — Image + Add/Stepper */}
              <View style={{ width: '30%' }}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Image
                    source={{ uri: img_url + item.service_image }}
                    style={styles.thumbnail}
                  />
                </View>

                <View style={{ margin: 3 }} />

                {/* CONDITIONAL RENDER */}
                {quantity > 0 ? (
                  // Show UIStepper when quantity > 0
                  <View
                    style={{
                      borderWidth: 1,
                      borderColor: colors.theme_fg,
                      borderRadius: 10,
                      padding: 4,
                      alignItems: 'center',
                      justifyContent: 'center',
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
                      initialValue={quantity}
                      value={quantity}
                      onValueChange={value => {
                        hapticFeedback();
                        add_to_cart(
                          value,
                          item.service_category_id,
                          item.service_name,
                          item.marked_price,
                          item.service_image,
                          item.service_duration,
                          item.id,
                        );
                      }}
                    />
                  </View>
                ) : (
                  // Show ADD button when quantity === 0
                  <TouchableOpacity
                    onPress={() => {
                      hapticFeedback();
                      add_to_cart(
                        1,
                        item.service_category_id,
                        item.service_name,
                        item.marked_price,
                        item.service_image,
                        item.service_duration,
                        item.id,
                      );
                    }}
                    activeOpacity={1}
                    style={{
                      borderWidth: 1,
                      borderColor: colors.theme_fg,
                      borderRadius: 10,
                      padding: 4,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Text
                      style={{
                        fontFamily: bold,
                        fontSize: 14,
                        color: colors.theme_bg,
                      }}
                    >
                      Add
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </View>
        </TouchableOpacity>
      );
    });
  };

  return (
    <SafeAreaView style={[styles.container,{marginBottom:insets.bottom,paddingTop:insets.top}]}>
      <StatusBar />
      <CustomHeader title="Services" onBackPress={() => navigation.goBack()} />
      <Loader visible={loading} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <Image
          source={{ uri: img_url + data.banner_image }}
          style={{
            width: '100%',
            height: 200,
            borderBottomLeftRadius: 20,
            borderBottomRightRadius: 20,
          }}
        />

        <View style={styles.parentInfo}>
          <Text style={styles.parentName}>{data.service_category}</Text>

          {/* Vendor Info */}
          <View style={styles.vendorSection}>
            <Image
              source={{ uri: vendorDetail?.image }}
              style={styles.vendorImage}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.vendorName}>
                {UcWords(vendorDetail?.name)}
              </Text>
              <Text style={styles.vendorDetails}>
                Since {vendorDetail?.since}
              </Text>
              <Text style={styles.vendorDetails}>
                ✅ {vendorDetail?.completed} Services Completed
              </Text>
            </View>
            <View style={styles.reviewBox}>
              <Icon
                type={Icons.Ionicons}
                name="star"
                style={{ fontSize: 18, color: colors.green }}
              />
              <Text style={styles.reviewText}>{vendorDetail?.review}</Text>
            </View>
          </View>
        </View>
        <Text style={styles.sectionTitle}>Available Services</Text>
        {show_service_list()}
        <View style={{ margin: '6%' }} />
      </ScrollView>
      {props.cart_count > 0 && (
        <TouchableOpacity
          activeOpacity={1}
          onPress={view_cart}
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
            View Cart ({props.cart_count})
          </Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg_grey,
  },
  parentInfo: {
    padding: 10,
  },
  parentName: {
    fontSize: responsiveFontSize(2.4),
    fontWeight: '700',
    color: COLORS.dark,
    marginBottom: 10,
  },
  vendorSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: 12,
    borderRadius: 12,
    shadowColor: COLORS.dark,
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  vendorImage: {
    width: 60,
    height: 60,
    borderRadius: 50,
    marginRight: 10,
  },
  vendorName: {
    fontWeight: '700',
    fontSize: responsiveFontSize(1.7),
    color: COLORS.dark,
  },
  vendorDetails: {
    color: COLORS.gray,
    fontSize: responsiveFontSize(1.7),
  },
  reviewBox: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  reviewText: {
    color: COLORS.dark,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: responsiveFontSize(2.4),
    fontWeight: '700',
    color: '#111',
    marginHorizontal: 16,
    marginVertical: 10,
  },
  serviceCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 14,
    shadowColor: COLORS.dark,
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 3,
    padding: 10,
  },
  serviceDetails: {
    flex: 1,
    justifyContent: 'space-between',
  },
  serviceName: {
    fontSize: responsiveFontSize(1.9),
    fontWeight: '700',
    color: COLORS.gray,
  },
  includeList: {
    marginBottom: 8,
  },
  includeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 1,
  },
  includeText: {
    fontSize: responsiveFontSize(1.5),
    color: COLORS.dark,
    marginLeft: 4,
  },
  price: {
    fontSize: responsiveFontSize(2),
    fontWeight: '700',
    color: COLORS.green2,
  },
  thumbnail: {
    width: '100%',
    height: 100,
    borderRadius: 12,
    marginRight: 10,
  },
});

function mapStateToProps(state) {
  return {
    cart_items: state.service_order.cart_items,
    cart_count: state.service_order.cart_count,
    sub_total: state.service_order.sub_total,
    service_id: state.service_order.service_id,
    service_category_id: state.service_order.service_category_id,
    delivery_charge: state.service_order.delivery_charge,
    current_lat: state.current_location.current_lat,
    current_lng: state.current_location.current_lng,
    service_type: state.service_order.service_type_id,
  };
}

const mapDispatchToProps = dispatch => ({
  serviceAddToCart: data => dispatch(serviceAddToCart(data)),
  serviceUpdateSubtotal: data => dispatch(serviceUpdateSubtotal(data)),
  serviceUpdateServiceId: data => dispatch(serviceUpdateServiceId(data)),
  serviceCategoryId: data => dispatch(serviceCategoryId(data)),
  serviceReset: () => dispatch(serviceReset()),
  serviceType: data => dispatch(serviceType(data)),
  serviceCalculateTotal: data => dispatch(serviceCalculateTotal(data)),
});

export default connect(mapStateToProps, mapDispatchToProps)(Service);
