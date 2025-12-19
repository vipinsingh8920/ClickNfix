import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  Image,
} from 'react-native';

import VectorIcon from '../../utils/VectorIcon';
import colors from '../../constants/colors';
import TextField from '../../components/TextField';
import Header from '../../components/Header';
import PlacesAutocompleteModal from '../../components/map/mapScreen';
import { post } from '../../utils/network/Network';
import { useAppSelector } from '../../redux/hooks';
import ImagePicker from 'react-native-image-crop-picker';
import { UcWords } from '../../utils/UcWords';
import { AsyncGet, AsyncSet } from '../../utils/AsyncGetSet';
import Loader from '../../components/Loader';
import { img_url } from '../../../config/Constants';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ProfileScreen: React.FC = () => {
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState<boolean>(false);

  const insets=useSafeAreaInsets();

  useEffect(() => {
    let isMounted = true;
    const loadData = async () => {
      setLoading(true);
      const userName = await AsyncGet('userDetail', 'array');
      console.log('fffffff', userName);
      setFullName(UcWords(userName.user.name));
      setEnterprise(
        UcWords(userName?.user?.enterprise_detail?.enterprise_name),
      );
      setSiret(userName?.user?.enterprise_detail?.siret_number);
      setEmail(userName?.user?.email);
      setMobile(userName?.user?.phone_with_code);
      setProfileImage(`${userName.user.profile_image}`);
      setLocation({
        country: userName?.user?.enterprise_detail?.country,
        state: userName?.user?.enterprise_detail?.state,
        city: userName?.user?.enterprise_detail?.city,
        latitude: userName?.user?.enterprise_detail?.latitude,
        longitude: userName?.user?.enterprise_detail?.longitude,
      });
      setLoading(false);
    };
    loadData();
    return () => {
      isMounted = false;
    };
  }, []);
  const [profileImage, setProfileImage] = useState<string | null>('');
  const [enterprise, setEnterprise] = useState<string>('');
  const [siret, setSiret] = useState<string>('');

  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [mobile, setMobile] = useState<string>('');
  const [latitude, setLatitude] = useState<string>('');
  const [longitude, setLongitude] = useState<string>('');
  const [country, setCountry] = useState<string>('');
  const [state, setState] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [modalVisible, setModalVisible] = useState(false);
  const [location, setLocation] = useState([]);
  const [image, setImage] = useState<any>({});

  const handleSave = async () => {
    if (!enterprise || !siret || !fullName || !email) {
      Alert.alert('Missing Info', 'Please fill in all required fields.');
      return;
    }

    let formdata = new FormData();
    formdata.append('enterprise_name', enterprise);
    formdata.append('email_address', email);
    formdata.append('siret_number', siret);
    formdata.append('name', fullName);
    formdata.append('country', location?.country);
    formdata.append('state', location?.state);
    formdata.append('city', location?.city);
    formdata.append('latitude', location?.latitude);
    formdata.append('longitude', location?.longitude);

    if (image) {
      formdata.append('profile_image', {
        uri: image?.path,
        name: image?.mime,
        type: 'image/jpeg',
      });
    }

    try {
      let res = await post('vendor/update-enterprise-details', formdata);
      updateUserImage(
        res?.data?.data?.user?.profile_image,
        res?.data?.data?.user?.name,
      );
      Alert.alert(
        'Profile Saved',
        'Your profile has been updated successfully.',
      );
    } catch (err) {
      console.log('error in updating profile', err);
      Alert.alert('Error', 'Something went wrong while saving profile.');
    } finally {
      console.log('request completed successfully!');
    }
  };

  const updateUserImage = async (newImage, name) => {
    try {
      const data = await AsyncGet('userDetail', 'array');
      if (!data || !data.user) {
        console.log('No user data found');
        return;
      }

      const updated = {
        ...data,
        user: {
          ...data.user,
          profile_image: newImage,
          name: name,
        },
      };

      await AsyncSet('userDetail', updated);

      console.log('Image updated successfully');
    } catch (error) {
      console.log('Error updating image', error);
    }
  };

  const pickImage = () => {
    ImagePicker.openPicker({
      avoidEmptySpaceAroundImage: true,
      width: 400,
      height: 400,
      cropping: true,
    }).then(async image => {
      setImage(image);
      setProfileImage('');
    });
  };

  const handleLocationConfirm = (locationDetails: any) => {
    setLocation({
      country: locationDetails.country,
      state: locationDetails.state,
      city: locationDetails.city,
      latitude: locationDetails.latitude,
      longitude: locationDetails.longitude,
    });
  };
  const handleGetLocation = async () => {
    setModalVisible(true);
  };

console.log('object',profileImage)

  return (
    <SafeAreaView style={{ flex: 1, paddingBottom: insets.bottom+70,paddingTop:insets.top }}>
      <Header title="Profile" />
      <Loader visible={loading} />
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ padding: 20 }}
      >
        <View style={styles.imageWrapper}>

          <TouchableOpacity onPress={pickImage}>
            {image?.path ? (
              <Image source={{ uri: image.path }} style={styles.profileImage} />
            ) : profileImage !='null'? (
              <Image
                source={{ uri: `${img_url}${profileImage}` }}
                style={styles.profileImage}
              />
            ) : (
              <View style={styles.placeholder}>
                <VectorIcon
                  set="material"
                  name="camera-alt"
                  size={40}
                  color={colors.white}
                />
              </View>
            )}
          </TouchableOpacity>

          <Text style={styles.uploadText}>Upload Profile Image</Text>
        </View>

        <TextField
          label="Enterprise Name"
          value={enterprise}
          onChangeText={setEnterprise}
          placeholder="Enter Enterprise Name"
          editable="yes"
          iconName="domain"
          required
        />

        <TextField
          label="SIRET Number"
          value={siret}
          editable="yes"
          onChangeText={setSiret}
          placeholder="Enter SIRET Number"
          iconName="id-card" // or similar
          iconType="FontAwesome"
          required
        />

        <TextField
          label="Full Name"
          value={fullName}
          onChangeText={setFullName}
          placeholder="Enter Full Name"
          iconName="user"
          iconType="FontAwesome"
          required
        />

        <TextField
          label="Email Address"
          value={email}
          editable="yes"
          onChangeText={setEmail}
          placeholder="Enter Email Address"
          iconName="email"
          keyboardType="email-address"
          required
        />

        <TextField
          label="Mobile Number"
          value={mobile}
          editable="yes"
          onChangeText={setMobile}
          placeholder="Enter Mobile Number"
          iconName="phone"
          keyboardType="phone-pad"
          required
        />

        {/* Capture Location Button */}
        {/* <TouchableOpacity
          style={styles.locationBtn}
          onPress={handleGetLocation}
        >
          <VectorIcon
            set="material"
            name="my-location"
            size={22}
            color={colors.white}
          />
          <Text style={styles.locationText}> Capture Current Location</Text>
        </TouchableOpacity> */}

        <PlacesAutocompleteModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          onLocationConfirm={handleLocationConfirm}
        />

        {/* Auto-filled Location Fields */}
        <TextField
          label="Latitude"
          value={location?.latitude}
          onChangeText={setLatitude}
          placeholder="Latitude"
          iconName="my-location"
          iconType="material"
          editable="yes"
        />
        <TextField
          label="Longitude"
          value={location?.longitude}
          onChangeText={setLongitude}
          placeholder="Longitude"
          iconName="my-location"
          iconType="material"
          editable="yes"
        />
        <TextField
          label="Country"
          value={location?.country}
          onChangeText={setCountry}
          placeholder="Country"
          iconName="public"
          editable="yes"
        />
        <TextField
          label="State"
          value={location?.state}
          onChangeText={setState}
          placeholder="State"
          iconName="flag"
          iconType="material"
          editable="yes"
        />
        <TextField
          label="City"
          value={location?.city}
          onChangeText={setCity}
          placeholder="City"
          iconName="location-city"
          iconType="material"
          editable="yes"
        />

        {/* Save Button */}
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveText}>Save Profile</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  locationBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    padding: 14,
    borderRadius: 10,
    justifyContent: 'center',
    marginBottom: 20,
  },
  locationText: {
    color: colors.white,
    fontWeight: '600',
    fontSize: 16,
  },
  saveBtn: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  saveText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  imageWrapper: {
    alignItems: 'center',
    marginBottom: 20,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: colors.primary,
  },
  placeholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadText: {
    marginTop: 8,
    fontSize: 14,
    color: colors.secondary,
    fontWeight: '500',
  },
});
