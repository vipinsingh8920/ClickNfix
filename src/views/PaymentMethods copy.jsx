import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  Alert,
  Modal,
} from 'react-native';
import * as colors from '../assets/css/Colors';
import {
  app_name,
  bold,
  api_url,
  img_url,
  get_payment_modes,
  base_url,
} from '../config/Constants';
import {
  useNavigation,
  useRoute,
  CommonActions,
} from '@react-navigation/native';
import axios from 'axios';
import { connect } from 'react-redux';
import RazorpayCheckout from 'react-native-razorpay';
import Loader from '../components/Loader';
import {
  serviceReset,
  serviceUpdatePaymentMode,
} from '../actions/ServiceOrderActions';
import { StatusBar } from '../components/StatusBar';
import CustomHeader from '../components/CustomHeader';
import { showError, showSuccess } from '../utils/Message';
import COLORS from '../components/Colors';
import VectorIcon from '../utils/VectorIcon';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import { WebView } from 'react-native-webview';

const PaymentMethods = props => {
  const navigation = useNavigation();
  const route = useRoute();
  console.log("hi",route);
  const [payment_list, setPaymentList] = useState([]);
  const [is_error, setError] = useState(0);
  const [type, setType] = useState(route.params.type);
  const [from, setFrom] = useState(route.params.from);
  const [data, setData] = useState(route.params.data);
  const [api_route, setApiRoute] = useState(route.params.route);
  const [amount, setAmount] = useState(route.params.amount);
  const [wallet, setWallet] = useState(0);
  const [loading, setLoading] = useState(false);
  const [payId, setPayId] = useState(null);
  const [showPayment, setShowPayment] = useState(false);

  useEffect(() => {
    payment_modes();
  }, []);

  const payment_modes = async () => {
    setLoading(true);
    await axios({
      method: 'post',
      url: api_url + get_payment_modes,
      data: { type: type, customer_id: global.id },
    })
      .then(async response => {
        setLoading(false);
        if (response.data.status == 1) {
          setPaymentList(response.data.result.payment_modes);
          setWallet(response.data.result.wallet_balance);
        } else {
          setError(1);
        }
      })
      .catch(error => {
        setLoading(false);
        console.log(error);
        showError('Sorry something went wrong');
      });
  };

  const razorpay = async id => {
    var options = await {
      description: 'Online Payment',
      currency: global.currency_short_code,
      key: global.razorpay_key,
      amount: parseInt(100 * amount),
      name: app_name,
      prefill: {
        email: global.email,
        contact: global.phone_number,
        name: global.customer_name,
      },
      theme: { color: colors.theme_bg },
    };
    await RazorpayCheckout.open(options)
      .then(data => {
        move_action(id);
      })
      .catch(error => {
        // handle failure
        showError('Your Transaction is declined');
      });
  };

  const pay_with_wallet = async id => {
    if (amount > wallet) {
      showError('Sorry insufficient wallet balance');
    } else {
      move_action(id);
    }
  };

  const normalizeBookingData = rawData => {
    let cleaned = { ...rawData };
    if (cleaned.customer_id) cleaned.customer_id = Number(cleaned.customer_id);
    if (cleaned.address_id) cleaned.address_id = Number(cleaned.address_id);
    if (cleaned.service_category_id)
      cleaned.service_category_id = Number(cleaned.service_category_id);
    if (cleaned.discount) cleaned.discount = Number(cleaned.discount);
    if (cleaned.sub_total) cleaned.sub_total = Number(cleaned.sub_total);
    if (cleaned.total) cleaned.total = Number(cleaned.total);
    if (cleaned.promo_id) cleaned.promo_id = Number(cleaned.promo_id);
    if (cleaned.delivery_charge)
      cleaned.delivery_charge = Number(cleaned.delivery_charge);
    if (cleaned.tax) cleaned.tax = Number(cleaned.tax);

    if (typeof cleaned.items === 'string') {
      try {
        cleaned.items = JSON.parse(cleaned.items);
      } catch (err) {
        console.warn('Invalid items JSON string:', err);
        cleaned.items = [];
      }
    }

    if (cleaned.booking_date && cleaned.booking_date.includes('-')) {
      let parts = cleaned.booking_date.split('-');
      if (parts.length === 3) {
        const year = parts[0];
        const month = parts[1].padStart(2, '0');
        const day = parts[2].padStart(2, '0');
        cleaned.booking_date = `${day}-${month}-${year}`;
      }
    }

    if (cleaned.booking_time && cleaned.booking_time.includes(':')) {
      const [hh, mm] = cleaned.booking_time.split(':');
      let hour = parseInt(hh);
      let ampm = 'am';
      if (hour >= 12) {
        ampm = 'pm';
        if (hour > 12) hour -= 12;
      } else if (hour === 0) {
        hour = 12;
      }
      cleaned.booking_time = `${hour}:${mm} ${ampm}`;
    }

    return cleaned;
  };

  const move_action = async paymentId => {
    try {
      let form_data = normalizeBookingData(data);
      form_data.payment_mode = Number(payId);
      form_data.payment_id = paymentId;
      if (from === 'service_cart') {
        setLoading(true);
        const response = await axios.post(api_url + api_route, form_data);
        setLoading(false);
        await props.serviceReset();
        showSuccess(response?.message);
        home();
      }
    } catch (error) {
      setLoading(false);
      showError('Sorry something went wrong');
    }
  };
  const home = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Home' }],
      }),
    );
  };

  const select_payment = async data => {
    setPayId(data.id);
    setShowPayment(true);
    // await props.serviceUpdatePaymentMode(data);
    // if (data.slug == 'cash') {
    //   move_action(data.id);
    // } else if (data.slug == 'razorpay') {
    //   await razorpay(data.id);
    // } else {
    //   await pay_with_wallet(data.id);
    // }
  };

  const handlePaymentNavigation = state => {
    if (state.url.includes('success')) {
      const urlParams = new URLSearchParams(state.url.split('?')[1]);
      const payment_id = urlParams.get('payment_id');
      setShowPayment(false);
      showSuccess(`✅ Payment Success! Enjoy all services`);
      move_action(payment_id);
    }
    if (state.url.includes('failed')) {
      setShowPayment(false);
      showError('❌ Payment Failed');
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      onPress={select_payment.bind(this, item)}
      style={styles.card}
    >
      <View style={styles.iconContainer}>
        <Image
          style={{ height: 40, width: 40, flex: 1 }}
          source={{ uri: img_url + item.icon }}
        />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.method}>{item.method}</Text>
        {item.payment_name ? (
          <Text style={styles.details}>{item.payment_name}</Text>
        ) : null}
      </View>
      <VectorIcon
        set={'material'}
        name={'chevron-right'}
        size={responsiveFontSize(3.5)}
        color={COLORS.darkGray}
        style={styles.icon}
      />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar />
      <CustomHeader title="Payment" onBackPress={() => navigation.goBack()} />
      <Loader visible={loading} />
      <ScrollView showsVerticalScrollIndicator={false} style={{ padding: 20 }}>
        <FlatList
          data={payment_list}
          renderItem={renderItem}
          keyExtractor={item => item.id}
        />
      </ScrollView>

      <Modal visible={showPayment} animationType="slide">
        <View style={{ flex: 1 }}>
          <CustomHeader
            title="Payment"
            onBackPress={() => setShowPayment(false)}
          />

          <WebView
            source={{ uri: `${base_url}payment/${global?.id}?type="normal"` }}
            onNavigationStateChange={handlePaymentNavigation}
          />
        </View>
      </Modal>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  button: {
    paddingLeft: 10,
    paddingRight: 10,
    borderRadius: 10,
    flexDirection: 'row',
    backgroundColor: colors.theme_fg_three,
  },
  heading: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
    color: '#333',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 14,
    marginBottom: 10,
    borderRadius: 12,
    elevation: 2, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e6f0ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  method: {
    fontSize: 16,
    fontWeight: '500',
    color: '#222',
  },
  details: {
    fontSize: 13,
    color: COLORS.dark,
    fontFamily: bold,
    marginTop: 2,
  },
});

function mapStateToProps(state) {
  return {
    payment_mode: state.service_order.payment_mode,
  };
}

const mapDispatchToProps = dispatch => ({
  serviceReset: () => dispatch(serviceReset()),
  serviceUpdatePaymentMode: data => dispatch(serviceUpdatePaymentMode(data)),
});

export default connect(mapStateToProps, mapDispatchToProps)(PaymentMethods);
