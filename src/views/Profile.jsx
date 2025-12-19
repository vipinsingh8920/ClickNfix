import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
  Image,
} from 'react-native';
import * as colors from '../assets/css/Colors';
import {
  bold,
  api_url,
  customer_get_profile,
  customer_profile_picture,
  customer_profile_picture_update,
  customer_profile_update,
  img_url,
} from '../config/Constants';
import { useNavigation, useRoute } from '@react-navigation/native';
import axios from 'axios';
import Loader from '../components/Loader';
import * as ImagePicker from 'react-native-image-picker';
// import RNFetchBlob from "rn-fetch-blob";
import ImgToBase64 from 'react-native-image-base64';
import PhoneInput from 'react-native-phone-input';
import { connect } from 'react-redux';
import {
  updateProfilePicture,
  updateProfileName,
} from '../actions/CurrentAddressActions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from '../components/StatusBar';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
import CustomHeader from '../components/CustomHeader';
import COLORS from '../components/Colors';
import { showError, showSuccess } from '../utils/Message';
import ImagePickerButton from '../components/ImagePickerButton';

const options = {
  title: 'Select a photo',
  takePhotoButtonTitle: 'Take a photo',
  chooseFromLibraryButtonTitle: 'Choose from gallery',
  base64: true,
  quality: 1,
  maxWidth: 500,
  maxHeight: 500,
};

const Profile = props => {
  const navigation = useNavigation();
  const route = useRoute();
  const [customer_name, setCustomerName] = useState('');
  const [phone_number, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [validation, setValidation] = useState(false);
  const [profile_details, setProfileDetails] = useState('');
  const [img_data, setImgData] = useState();
  const [profile_image, setProfileImage] = useState('');
  const [profile_timer, setProfileTimer] = useState(true);
  const phone_ref = useRef(null);
  const [wallet_amount, setWalletAmount] = useState(0);

  const handleBackButtonClick = () => {
    navigation.goBack();
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', async () => {
      view_profile();
    });
    return unsubscribe;
  }, []);

  const Select_photo = async item => {
    await profileimageupdate(item);

    // if (profile_timer) {
    //   ImagePicker.launchImageLibrary(options, async response => {
    //     if (response.didCancel) {
    //       console.log('User cancelled image picker');
    //     } else if (response.error) {
    //       console.log('ImagePicker Error: ', response.error);
    //     } else {
    //       const source = response.assets[0].uri;
    //       setImgData(response.data);
    //       await ImgToBase64.getBase64String(response.assets[0].uri)
    //         .then(async base64String => {
    //           await profileimageupdate(base64String);
    //           setProfileImage(response.assets[0].uri);
    //         })
    //         .catch(err => console.log(err));
    //     }
    //   });
    // } else {
    //   showError('Please try after 20 seconds');
    // }
  };

  const profileimageupdate = async data_img => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('image', {
        uri: data_img.uri,
        type: data_img.type,
        name: data_img.name || 'upload.jpg',
      });

      const response = await axios.post(
        api_url + customer_profile_picture,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        },
      );
      console.log(response);
      // setLoading(false);
      if (response.data.result) {
        await profile_image_update(response.data.result);
      }
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };

  const profile_image_update = async data => {
    setLoading(true);
    await axios({
      method: 'post',
      url: api_url + customer_profile_picture_update,
      data: { id: global.id, profile_image: data },
    })
      .then(async response => {
        setLoading(false);
        console.log(response);
        if (response.data.status == 1) {
          showSuccess('Update Successfully');
          saveProfilePicture(data);
          setProfileTimer(false);
          setTimeout(function () {
            setProfileTimer(true);
          }, 20000);
        } else {
          showError(response.data.message);
        }
      })
      .catch(error => {
        setLoading(false);
        showError('Sorry something went wrong');
      });
  };

  const saveProfilePicture = async data => {
    try {
      await AsyncStorage.setItem('profile_picture', data.toString());
      view_profile();
      await props.updateProfilePicture(props.profile_picture);
    } catch (e) {
      showError(e);
    }
  };

  const profile_validation = async () => {
    if (!customer_name || !email) {
      showError('Please enter profile details.');
      await setValidation(false);
    } else {
      await setValidation(true);
      get_profile_update();
    }
  };

  const get_profile_update = async () => {
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append('id', global?.id);
      formData.append('name', customer_name);
      formData.append('email', email);
      formData.append('phone_number', phone_number);

      if (profile_image) {
        formData.append('profile_image', {
          uri: profile_image,
          type: 'image/jpeg',
          name: 'profile.jpg',
        });
      }

      const response = await axios.post(
        api_url + customer_profile_update,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        },
      );

      setLoading(false);
      if (response?.data?.data?.status == 1) {
        saveData(response?.data);
      } else {
        showError(response?.data?.message);
      }
    } catch (error) {
      setLoading(false);
      console.log(error);
      showError('Sorry something went wrong');
    }
  };

  const saveData = async data => {
    try {
      await AsyncStorage.setItem('id', `${data.data.id}`);
      await AsyncStorage.setItem('customer_name', `${data.data.name}`);
      await AsyncStorage.setItem('email', `${data.data.email}`);
      await AsyncStorage.setItem(
        'profile_picture',
        `${data.data.profile_image}`,
      );

      global.id = await `${data.data.id}`;
      global.email = await `${data.data.email}`;
      await props.updateProfilePicture(`${data.data.profile_image}`);
      await props.updateProfileName(`${data.data.name}`);
      //await view_profile();
      await handleBackButtonClick();
    } catch (e) {
      showError(e);
    }
  };

  const view_profile = async () => {
    let res = await AsyncStorage.getItem('profile_picture');
    setImgData(res);
    setLoading(true);
    await axios({
      method: 'post',
      url: api_url + customer_get_profile,
      data: { id: global.id },
    })
      .then(async response => {
        setLoading(false);
        setProfileDetails(response.data.result);
        setEmail(response.data.result.email);
        setCustomerName(response.data.result.name);
        props.updateProfilePicture(response.data.result.profile_image);
        setPhoneNumber(response.data.result.phone_with_code);
        setWalletAmount(response.data.result.wallet);
        console.log(JSON.stringify(response.data.result.wallet));
      })
      .catch(error => {
        setLoading(false);
        showError('Sorry something went wrong');
      });
  };

  const change_password = () => {
    navigation.navigate('CreatePassword', { from: 'profile', id: global.id });
  };

  const hapticFeedback = () => {
    ReactNativeHapticFeedback.trigger('impactHeavy', {
      enableVibrateFallback: true,
      ignoreAndroidSystemSettings: false,
    });
  };

  const handleSubmit = () => {
    // profile_validation.bind(this)
    profile_validation();
    hapticFeedback();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar />
      <CustomHeader title="Profile" onBackPress={() => navigation.goBack()} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="always"
      >
        <Loader visible={loading} />
        <View style={{ margin: 10 }} />
        <View style={styles.profileContainer}>
          <Image
            style={styles.profileImage}
            // source={{
            //   uri: global.profile_picture?img_url+'uploads/'+global.profile_picture:`${img_url}profile.jpeg`
            // }}

            source={{
              uri:
                img_data != 'null'
                  ? `${img_url}uploads/${img_data}`
                  : `${img_url}profile.jpeg`,
            }}
          />
          <ImagePickerButton
            onSelect={Select_photo}
            width={512}
            height={512}
            name="Profile upload"
            type="profile"
            borderRads={100}
          />
        </View>

        <View style={{ margin: 5 }} />
        {/* <View
          style={{
            width: '100%',
            padding: 5,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text
            style={{ color: colors.theme_fg, fontFamily: bold, fontSize: 14 }}
          >
            (Your wallet balance {global.currency} {wallet_amount})
          </Text>
        </View> */}
        <View style={{ padding: 20 }}>
          <View style={styles.textFieldcontainer}>
            <TextInput
              style={styles.textField}
              placeholder="Name"
              placeholderTextColor={colors.grey}
              underlineColorAndroid="transparent"
              onChangeText={text => setCustomerName(text)}
              value={customer_name}
            />
          </View>
          <View style={{ margin: 5 }} />
          <View style={styles.textFieldcontainer}>
            <PhoneInput
              ref={phone_ref}
              style={{ borderColor: colors.theme_fg_two }}
              flagStyle={styles.flag_style}
              initialValue={global.phone_with_code}
              disabled={true}
              initialCountry="lb"
              offset={10}
              textStyle={styles.country_text}
              textProps={{ placeholder: '', placeholderTextColor: colors.grey }}
              autoFormat={true}
            />
          </View>
          <View style={{ margin: 5 }} />
          <View style={styles.textFieldcontainer}>
            <TextInput
              style={styles.textField}
              placeholder="Email"
              placeholderTextColor={colors.grey}
              underlineColorAndroid="transparent"
              onChangeText={text => setEmail(text)}
              value={email}
            />
          </View>
          <View style={{ margin: 20 }} />
          <TouchableOpacity onPress={handleSubmit} style={styles.button}>
            <Text style={{ color: colors.theme_fg_three, fontFamily: bold }}>
              Submit
            </Text>
          </TouchableOpacity>
          <View style={{ margin: 10 }} />
          <TouchableOpacity
            onPress={change_password}
            style={styles.password_button}
          >
            <Text style={{ color: colors.theme_fg, fontFamily: bold }}>
              Change Password
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    padding: 5,
  },
  textField: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    height: 45,
    backgroundColor: colors.theme_bg_three,
    color: colors.theme_fg_two,
    fontSize: 14,
  },
  button: {
    paddingTop: 10,
    paddingBottom: 10,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.theme_fg,
  },
  password_button: {
    paddingTop: 10,
    paddingBottom: 10,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: colors.theme_fg,
    borderWidth: 1,
  },
  box: {
    left: Dimensions.get('window').width / 2 - 50,
    backgroundColor: 'transparent',
    width: 100,
    height: 100,
    borderRadius: 60,
    borderColor: colors.theme_bg_two,
    flexDirection: 'row',
  },
  profile: {
    width: 100,
    height: 100,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  flag_style: {
    width: 38,
    height: 24,
  },
  country_text: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    height: 45,
    color: COLORS.dark,
    backgroundColor: colors.theme_bg_three,
  },
  profileContainer: {
    alignSelf: 'center',
    position: 'relative',
    width: 100,
    height: 100,
    marginVertical: 10,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
});

function mapStateToProps(state) {
  return {
    profile_picture: state.current_location.profile_picture,
    profile_name: state.current_location.profile_name,
  };
}

const mapDispatchToProps = dispatch => ({
  updateProfilePicture: data => dispatch(updateProfilePicture(data)),
  updateProfileName: data => dispatch(updateProfileName(data)),
});

export default connect(mapStateToProps, mapDispatchToProps)(Profile);
