import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Platform,
  Modal,
  Dimensions,
  Alert,
} from 'react-native';
import Icon, { Icons } from '../components/Icons';
import * as colors from '../assets/css/Colors';
import {
  regular,
  bold,
  address_lottie,
  customer_get_address,
  api_url,
  add_address,
  customer_edit_address,
} from '../config/Constants';
import LottieView from 'lottie-react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import axios from 'axios';
import Loader from '../components/Loader';
//import RNAndroidLocationEnabler from 'react-native-android-location-enabler';
import { updateAddress } from '../actions/CurrentAddressActions';
import { connect } from 'react-redux';
import { StatusBar } from '../components/StatusBar';
import { promptForEnableLocationIfNeeded } from 'react-native-android-location-enabler';
import CustomHeader from '../components/CustomHeader';
import COLORS from '../components/Colors';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import { showError, showSuccess } from '../utils/Message';
import TextArea from '../components/TextArea';
import Ionicons from 'react-native-vector-icons/Ionicons';
import TextField from '../components/TextField';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const AddressList = props => {
  const navigation = useNavigation();
  const route = useRoute();
  const [loading, setLoading] = useState(false);
  const [address_value, setAddressValue] = useState([]);
  const [count, setCount] = useState('');
  const [from, setFrom] = useState(route?.params?.from);
  const [address, setAddress] = useState('');
  const [mobile, setMobile] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [fullName, setFullName] = useState('');
  const [landmark, setLandMark] = useState('');
  const [visible, setVisible] = useState(false);
  const [errors, setErrors] = useState('');
  const [editId, setEditId] = useState(null);
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [country, setCountry] = useState('');
  const [state, setState] = useState('');

  const insets = useSafeAreaInsets();

  const handleBackButtonClick = () => {
    navigation.goBack();
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', async () => {
      await get_address();
    });
    return unsubscribe;
  }, []);

  const save_address = async (id, address_type) => {
    // navigation.navigate("AddAddress", { id: id, tag_id:address_type })
    if (Platform.OS === 'android') {
      promptForEnableLocationIfNeeded({ interval: 10000, fastInterval: 5000 })
        .then(data => {
          navigation.navigate('AddAddress', { id: id, tag_id: address_type });
        })
        .catch(err => {});
    } else {
      navigation.navigate('AddAddress', { id: id, tag_id: address_type });
    }
  };

  const select_address = async data => {
    if (from == 'cart') {
      await props.updateAddress(data);
      handleBackButtonClick();
    }
  };

  const get_address = async () => {
    setLoading(true);
    await axios({
      method: 'post',
      url: api_url + customer_get_address,
      data: { customer_id: global.id },
    })
      .then(async response => {
        setLoading(false);
        setAddressValue(response.data.result);
        setCount(response.data.result.length);
      })
      .catch(error => {
        setLoading(false);
        showError('Sorry something went wrong');
      });
  };

  // const SubmitUpdateAddress = async () => {
  //   try {
  //     setLoading(true);
  //     setVisible(false);
  //     const formData = new FormData();
  //     formData.append('address', address);
  //     formData.append('landmark', landmark);
  //     formData.append('phone', mobile);
  //     formData.append('first_name', fullName);
  //     formData.append('city', city);
  //     formData.append('state', state);
  //     formData.append('pincode', pincode);
  //     formData.append('country', country);
  //     formData.append('lat', latitude);
  //     formData.append('lng', longitude);

  //     const response = await axios.post(
  //       api_url + `${customer_edit_address}/${editId}`,
  //       formData,
  //       {
  //         headers: {
  //           'Content-Type': 'multipart/form-data',
  //         },
  //       },
  //     );
  //     if (response?.data?.status === true) {
  //       setLoading(false);
  //       showSuccess(response?.data?.message);
  //       get_address();
  //       setVisible(false);
  //     }
  //   } catch (err) {
  //     showError('error add address', err);
  //   } finally {
  //     console.log('request completed!');
  //   }
  // };

  const SubmitUpdateAddress = async () => {
    try {
      // 🔹 Validate mobile number
      if (
        !mobile ||
        mobile.trim() === '' ||
        mobile.length !== 10 ||
        !/^[0-9]{10}$/.test(mobile)
      ) {
        Alert.alert('Please enter a valid 10-digit mobile number');
        return;
      }

      // 🔹 Validate pincode
      if (
        !pincode ||
        pincode.trim() === '' ||
        pincode.length !== 6 ||
        !/^[0-9]{6}$/.test(pincode)
      ) {
        Alert.alert('Please enter a valid 6-digit pincode');
        return;
      }

      // 🔹 Validate required address fields (optional, good practice)
      if (!address || address.trim() === '') {
        Alert.alert('Address is required');
        return;
      }

      setLoading(true);
      setVisible(false);

      const formData = new FormData();
      formData.append('address', address);
      formData.append('landmark', landmark);
      formData.append('phone', mobile);
      formData.append('first_name', fullName);
      formData.append('city', city);
      formData.append('state', state);
      formData.append('pincode', pincode);
      formData.append('country', country);
      formData.append('lat', latitude);
      formData.append('lng', longitude);

      const response = await axios.post(
        `${api_url}${customer_edit_address}/${editId}`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        },
      );

      if (response?.data?.status === true) {
        setLoading(false);
        showSuccess(response?.data?.message);
        get_address();
        setVisible(false);
      }
    } catch (err) {
      showError('Error while adding address');
      console.error(err);
    } finally {
      console.log('Request completed!');
    }
  };

  const SetItem = item => {
    console.log('item', item);
    setEditId(item.id);
    setAddress(item.address);
    setLandMark(item.landmark);
    setMobile(item.phone);
    setFullName(item.first_name);
    setCity(item.city);
    setPincode(item.pincode);
    setLatitude(item.lat);
    setLongitude(item.lng);
    setState(item.state);
    setCountry(item.country);
    setVisible(true);
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      activeOpacity={1}
      onPress={select_address.bind(this, item)}
      style={{
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderColor: colors.light_grey,
        paddingTop: 15,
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
        <Text style={{ fontFamily: regular, fontSize: 12, color: colors.grey }}>
          {item.address}
        </Text>
      </View>
      <View
        style={{
          width: '10%',
          justifyContent: 'center',
          alignItems: 'flex-end',
        }}
      >
        <TouchableOpacity
          //onPress={save_address.bind(this, item.id, item.address_type)}
          onPress={() => SetItem(item)}
        >
          <Icon
            type={Icons.Ionicons}
            name="create-outline"
            color={COLORS.dark}
            style={{ fontSize: responsiveFontSize(2.5) }}
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView
      style={[
        styles.container,
        { marginBottom: insets.bottom, paddingTop: insets.top },
      ]}
    >
      <StatusBar />
      <CustomHeader
        title="All address"
        onBackPress={() => navigation.goBack()}
      />
      <ScrollView showsVerticalScrollIndicator={false} style={{ padding: 10 }}>
        <Loader visible={loading} />
        <View style={{ margin: 0 }} />
        <TouchableOpacity onPress={save_address.bind(this, 0)}>
          <Text
            style={{
              color: colors.theme_fg_two,
              fontFamily: bold,
              fontSize: 18,
            }}
          >
            + Add Address
          </Text>
        </TouchableOpacity>

        {count == 0 ? (
          <>
            <View style={{ marginTop: '20%' }}>
              {/*  <View style={{ height:250 }}>
              <LottieView source={address_lottie} autoPlay loop />
            </View> */}
              <Text
                style={{
                  alignSelf: 'center',
                  fontFamily: bold,
                  fontSize: 14,
                  color: colors.theme_fg_two,
                }}
              >
                No address added yet..
              </Text>
            </View>
            <LottieView
              style={styles.lottie}
              speed={0.8}
              source={add_address} // Replace with your Lottie file path
              autoPlay
              loop
            />
          </>
        ) : (
          <>
            <FlatList
              data={address_value}
              renderItem={renderItem}
              keyExtractor={item => item.id}
            />
            {address_value.length < 3 ? (
              <LottieView
                style={styles.lottie}
                speed={0.8}
                source={add_address} // Replace with your Lottie file path
                autoPlay
                loop
              />
            ) : (
              <></>
            )}
          </>
        )}
      </ScrollView>

      <Modal visible={visible} animationType="slide" transparent>
        <View style={{ flex: 1, marginBottom: insets.bottom }}>
          <ScrollView contentContainerStyle={styles.overlay}>
            <View style={styles.modalContainer}>
              <View style={styles.header}>
                <Text style={styles.title}>Location Details</Text>

                <TouchableOpacity onPress={() => setVisible(false)}>
                  <Ionicons name="close" size={24} color="#333" />
                </TouchableOpacity>
              </View>
              {errors && (
                <Text style={[styles.title, { color: COLORS.danger }]}>
                  ⚠️{errors}
                </Text>
              )}

              <TextArea
                label="Address"
                value={address}
                onChangeText={setAddress}
                placeholder="Write your address here..."
                iconType="ionicon"
                iconName="home"
                required
                numberOfLines={4}
              />
              <TextField
                label="landmark"
                value={landmark}
                onChangeText={setLandMark}
                placeholder="Enter landmark"
                iconType="ionicon"
                iconName="business"
              />
              <TextField
                label="Mobile Number"
                value={mobile}
                required
                onChangeText={text => setMobile(text)}
                placeholder="Enter mobile number"
                iconName="phone"
                keyboardType="numeric"
              />

              <TextField
                label="fullName"
                value={fullName}
                required
                onChangeText={setFullName}
                placeholder="Enter full name"
                iconType="AntDesign"
                iconName="user"
              />

              <TextField
                label="City"
                value={city}
                required
                onChangeText={setCity}
                placeholder="Enter city"
                iconType="ionicon"
                iconName="business"
              />

              <TextField
                label="Pincode"
                value={pincode}
                onChangeText={setPincode}
                placeholder="Enter pincode"
                iconType="ionicon"
                iconName="mail"
                keyboardType="numeric"
              />
              <TouchableOpacity
                style={styles.saveBtn}
                onPress={SubmitUpdateAddress}
              >
                <Text style={styles.saveText}>Update</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.theme_bg_three,
  },
  lottie: {
    height: 350,
    width: 400,
    marginVertical: 100,
  },
  overlay: {
    paddingVertical: 30,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: width * 0.9,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    elevation: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  saveBtn: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 12,
    alignItems: 'center',
  },
  saveText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});

const mapDispatchToProps = dispatch => ({
  updateAddress: data => dispatch(updateAddress(data)),
});

export default connect(null, mapDispatchToProps)(AddressList);
