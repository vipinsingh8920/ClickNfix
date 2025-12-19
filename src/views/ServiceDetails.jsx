import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  Dimensions,
  Text,
  SafeAreaView,
  ScrollView,
  Image,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import * as colors from '../assets/css/Colors';
import { regular, img_url, bold } from '../config/Constants';
import { useNavigation, useRoute } from '@react-navigation/native';
import RBSheet from 'react-native-raw-bottom-sheet';
import { connect } from 'react-redux';
import Icon, { Icons } from '../components/Icons';
import UIStepper from 'react-native-ui-stepper';
import {
  serviceReset,
  serviceType,
  serviceCalculateTotal,
  serviceAddToCart,
  serviceUpdateSubtotal,
  serviceUpdateServiceId,
  serviceCategoryId,
} from '../actions/ServiceOrderActions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from '../components/StatusBar';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
import CustomHeader from '../components/CustomHeader';
import { showError } from '../utils/Message';
import { ucfirst, UcWords } from '../utils/UcWords';
import COLORS from '../components/Colors';
import { formatCurrency } from '../utils/formatCurrency';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const ServiceDetails = props => {
  const navigation = useNavigation();
  const route = useRoute();
  const [data, setData] = useState(route.params.item);
  const [current_question, setCurrentQuestion] = useState('');
  const [current_answer, setCurrentAnswer] = useState('');
  const [vendorData, setVendorData] = useState(route.params.vendorDetail);

  const insets=useSafeAreaInsets();

  console.log('ffff',data)

  const rbSheet = useRef(null);
  const [service_type_id, setserviceTypeId] = useState(
    route.params.service_type_id,
  );
  const [view_value, setViewValue] = useState(true);
  const service_excludes = () => {
    return data.service_excludes.map((data, index) => {
      return (
        <View
          key={index}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginVertical: 2,
          }}
        >
          <Icon
            type={Icons.Ionicons}
            name="close-circle"
            style={{ fontSize: 18, color: '#E53935' }}
          />

          <Text style={{ marginLeft: 6, color: '#555' }}>
            {ucfirst(data.title)}
          </Text>
        </View>
      );
    });
  };

  const service_includes = () => {
    return data.service_includes.map((data, index) => {
      return (
        <View
          key={index}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginVertical: 2,
          }}
        >
          <Icon
            type={Icons.Ionicons}
            name="checkmark-circle"
            style={{ fontSize: 18, color: colors.green }}
          />
          <Text style={{ marginLeft: 6, color: '#555' }}>
            {ucfirst(data.title)}
          </Text>
        </View>
      );
    });
  };

  const check_service_type = async () => {
    if (
      props.service_type == service_type_id ||
      props.service_type == undefined
    ) {
      props.serviceType(service_type_id);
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
              await props.serviceType(service_type_id);
              alert('Now you can add services');
              return true;
            },
          },
        ],
        { cancelable: false },
      );
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => open_answer(item.question, item.answer)}>
      <View
        style={{
          flexDirection: 'row',
          borderBottomWidth: 1,
          borderColor: colors.light_grey,
          paddingTop: 7,
          paddingBottom: 15,
        }}
      >
        <View
          style={{
            width: '90%',
            justifyContent: 'center',
            alignItems: 'flex-start',
          }}
        >
          <Text
            style={{ fontFamily: regular, fontSize: 14, color: colors.grey }}
          >
            {item.question}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const open_answer = async (question, answer) => {
    setCurrentQuestion(question);
    setCurrentAnswer(answer);
    rbSheet.current.open();
  };

  const check_add_to_cart = async (
    service_id,
    service_category_id,
    service_name,
    price,
    service_image,
    service_duration,
  ) => {
    let cart_items = await props.cart_items;
    let old_item_details = await cart_items[service_id];
    let sub_total = parseFloat(props.sub_total);
    if (old_item_details == undefined) {
      let item = {
        service_id: service_id,
        service_category_id: service_category_id,
        service_name: service_name,
        service_image: service_image,
        service_duration: service_duration,
        price: parseFloat(price),
      };
      sub_total = parseFloat(sub_total) + parseFloat(price);
      cart_items[service_id] = item;
      await props.serviceAddToCart(cart_items);
      await props.serviceUpdateSubtotal(sub_total.toFixed(2));
      await props.serviceUpdateServiceId(service_id);
      await props.serviceCategoryId(service_category_id);
      await props.serviceCalculateTotal();
    } else {
      delete cart_items[service_id];
      sub_total = parseFloat(sub_total) - parseFloat(price);
      await props.serviceAddToCart(cart_items);
      await props.serviceUpdateSubtotal(sub_total);
      await props.serviceUpdateServiceId(service_id);
      await props.serviceCategoryId(service_category_id);
      await props.serviceCalculateTotal();
    }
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

  const add_to_cart = async (
    qty,
    item_id,
    item_name,
    price,
    item_image,
    service_duration,
    id,
  ) => {
    if (check_service_type()) {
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
          console.log(JSON.stringify(cart_items) + 'add');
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
        console.log(JSON.stringify(cart_items) + 'delete');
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
      showError(e);
    }
  };

  const hapticFeedback = () => {
    ReactNativeHapticFeedback.trigger('impactHeavy', {
      enableVibrateFallback: true,
      ignoreAndroidSystemSettings: false,
    });
  };

  return (
    <SafeAreaView style={[styles.container,{paddingTop:insets.top}]}>
      <StatusBar />
      <CustomHeader
        title="Service details"
        onBackPress={() => navigation.goBack()}
      />
      <ScrollView showsVerticalScrollIndicator={false}   contentContainerStyle={{ paddingBottom: insets.bottom + 140 }} 
>
        <Image
          source={{ uri: route.params.serviceBanner }}
          style={{
            width: '100%',
            height: 200,
            borderBottomLeftRadius: 20,
            borderBottomRightRadius: 20,
          }}
        />

        <Image
          source={{ uri: img_url + data.service_image }}
          style={{
            width: 120,
            height: 120,
            borderRadius: 12,
            borderWidth: 3,
            borderColor: '#fff',
            position: 'absolute',
            top: 150,
            left: width / 2 - 60,
            zIndex: 10,
          }}
        />

        <View
          style={{
            marginTop: 80,
            marginHorizontal: 16,
            backgroundColor: '#fff',
            borderRadius: 16,
            padding: 16,
            shadowColor: '#000',
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 4,
          }}
        >
          <Text
            style={{
              fontSize: 22,
              fontWeight: '700',
              color: COLORS.dark,
              marginBottom: 12,
            }}
          >
            {UcWords(data.service_name)}
          </Text>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: 12,
            }}
          >
            <Image
              source={{ uri: vendorData?.image }}
              style={{
                width: 50,
                height: 50,
                borderRadius: 25,
                marginRight: 12,
              }}
            />
            <View style={{ flex: 1 }}>
              <Text
                style={{ fontWeight: '700', color: COLORS.dark, fontSize: 16 }}
              >
                {UcWords(vendorData?.name)}
              </Text>
              <Text style={{ color: COLORS.gray, fontSize: 13 }}>
                Since {vendorData?.since}
              </Text>
              <Text style={{ color: COLORS.gray, fontSize: 13 }}>
                ✅ {vendorData?.completed} Services Completed
              </Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <Icon
                type={Icons.Ionicons}
                name="star"
                style={{ fontSize: 18, color: colors.green }}
              />
              <Text style={{ fontWeight: '600', color: '#333' }}>
                {vendorData?.review}
              </Text>
            </View>
          </View>

          <Text
            style={{
              fontWeight: '700',
              color: COLORS.dark,
              fontSize: 16,
              marginBottom: 8,
            }}
          >
            What's Included
          </Text>
          {service_includes()}
          <Text
            style={{
              fontWeight: '700',
              color: COLORS.dark,
              fontSize: 16,
              marginTop: 12,
              marginBottom: 8,
            }}
          >
            What's Excluded
          </Text>
          {service_excludes()}
          <Text
            style={{
              fontWeight: '700',
              fontSize: 16,
              marginTop: 12,
              marginBottom: 8,
              color: COLORS.dark,
            }}
          >
            Frequently Asked Questions
          </Text>

          <FlatList
            data={data.service_questions}
            renderItem={renderItem}
            keyExtractor={item => item.id}
          />
        </View>
      </ScrollView>

      <RBSheet
        ref={rbSheet}
        height={300}
        openDuration={250}
        customStyles={{
          container: {
            justifyContent: 'flex-start',
            alignItems: 'center',
            padding: 10,
          },
        }}
      >
        <View style={{ margin: 5 }} />
        <Text
          style={{
            fontSize: 18,
            letterSpacing: 0.5,
            fontFamily: bold,
            color: colors.theme_fg_two,
          }}
        >
          {current_question}
        </Text>
        <View style={{ margin: 5 }} />
        <Text
          style={{
            fontSize: 14,
            fontFamily: regular,
            color: colors.theme_fg_two,
          }}
        >
          {current_answer}
        </Text>
      </RBSheet>

      <View
        style={{
          position: 'absolute',
          bottom: 0,
          width: '100%',
          backgroundColor: '#fff',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: 16,
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          shadowColor: '#000',
          shadowOpacity: 0.1,
          shadowRadius: 8,
          elevation: 10,
          marginBottom:insets.bottom
        }}
      >
        <View style={{ width: '100%', flexDirection: 'column' }}>
          {props.cart_count > 0 && (
            <TouchableOpacity
              activeOpacity={1}
              onPress={view_cart}
              style={{
                height: 40,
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
          <View
            style={{ flexDirection: 'row', justifyContent: 'space-between' }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Image
                source={{ uri: img_url + data.service_image }}
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 12,
                  marginRight: 12,
                }}
              />
              <View>
                <Text
                  style={{ fontSize: 16, fontWeight: '700', color: '#2E7D32' }}
                >
                  Per hour {formatCurrency(data.marked_price, 'EUR')}
                </Text>
                {/* <Text style={{ fontSize: responsiveFontSize(1.7), color: '#666' }}>⏱ {data.service_duration} min</Text> */}
              </View>
            </View>
            <View style={{ width: '30%', alignItems: 'center' }}>
              {(() => {
                const cartItem = props.cart_items.find(
                  x => x.product_id == data.id,
                );
                const quantity = cartItem ? cartItem.qty : 0;

                if (quantity > 0) {
                  // Show stepper when quantity > 0
                  return (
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
                            data.service_category_id,
                            data.service_name,
                            data.marked_price,
                            data.service_image,
                            data.service_duration,
                            data.id,
                          );
                        }}
                      />
                    </View>
                  );
                } else {
                  // Show Add button when quantity === 0
                  return (
                    <TouchableOpacity
                      onPress={() => {
                        hapticFeedback();
                        add_to_cart(
                          1,
                          data.service_category_id,
                          data.service_name,
                          data.marked_price,
                          data.service_image,
                          data.service_duration,
                          data.id,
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
                        width: '80%',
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
                  );
                }
              })()}
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.theme_bg_three,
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
    service_type: state.service_order.service_type,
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

export default connect(mapStateToProps, mapDispatchToProps)(ServiceDetails);
