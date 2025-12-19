import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  Alert,
  Platform,
  SafeAreaView,
} from 'react-native';
import COLORS from '../components/Colors';
import { useNavigation } from '@react-navigation/native';
import CustomHeader from '../components/CustomHeader';
import DropDownBottomModal from '../components/DropDownBottomModal';
import TextArea from '../components/TextArea';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import ImagePickerButton from '../components/ImagePickerButton';
import { showError, showSuccess } from '../utils/Message';
import { postData } from '../components/axios';
import Loader from '../components/Loader';
import axios from 'axios';
import { api_url } from '../config/Constants';
import PlacesAutocompleteModal from '../components/map/mapScreen';
import Icon, { Icons } from '../components/Icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
//import * as ImagePicker from "expo-image-picker";
type Category = {
  id: string;
  label: string;
};
type FormType = {
  category_id: Category[]; // array of objects
  title: string;
  message: string;
  image: string | null;
  landmark: string;
};
type LocationType = {
  latitude: string; // array of objects
  longitude: string;
  address: string;
};
export default function EmergencyRequest() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<FormType>({
    category_id: [], // start with empty array
    title: '',
    message: '',
    image: null,
    landmark: '',
  });
  const handleChange = (key: string, value: string) => {
    setForm({ ...form, [key]: value });
  };
  const handleSelection = (selectedItems: any) => {
    handleChange('category_id', selectedItems);
  };

  const insets = useSafeAreaInsets();

  const [location, setLocation] = useState<LocationType>({
    latitude: '',
    longitude: '',
    address: '',
  });
  const handleChangeLocation = (key: string, value: string) => {
    setLocation({ ...location, [key]: value });
  };
  const [modalVisible, setModalVisible] = useState(false);
  const handleLocationConfirm = (locationDetails: any) => {
    setLocation({
      latitude: locationDetails.latitude,
      longitude: locationDetails.longitude,
      address: locationDetails.address,
    });
  };
  const handleGetLocation = async () => {
    setModalVisible(true);
  };
  const navigation: any = useNavigation();

  const validateForm = (): boolean => {
    if (form.category_id.length == 0) {
      showError('⚠️ Category category is required.');
      return false;
    }
    if (!form.title.trim()) {
      showError('⚠️ Title is required.');
      return false;
    }
    if (form.message.trim() == '') {
      showError('⚠️ Message is required.');
      return false;
    }
    if (!location.address) {
      showError('⚠️ Address is required.');
      return false;
    }

    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return false;
    }
    try {
      setLoading(true);
      let formData = new FormData();
      formData.append('category_id', form.category_id[0].id);
      formData.append('user_id', global?.id);
      formData.append('title', form.title);
      formData.append('message', form.message);
      formData.append('landmark', form.landmark);
      formData.append(
        'address',
        JSON.stringify({
          latitude: location.latitude,
          longitude: location.longitude,
          address: location.address,
        }),
      );

      if (form.image) {
        formData.append('image', {
          uri: form.image.uri,
          type: form.image.type,
          name: form.image.name || 'emergencyChat.jpg',
        });
      }
      const response: any = await axios.post(
        api_url + 'emergency-chat',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        },
      );
      if (response.data.success) {
        showSuccess(response.data.message);
        setForm({
          category_id: [],
          title: '',
          message: '',
          image: null,
          landmark: '',
        });
        setLocation({
          latitude: '',
          longitude: '',
          address: '',
        });
        navigation.navigate('SuccessEmerhencyRequest', {
          request: response.data.data,
        });
      }
      setLoading(false);
    } catch (error) {
      // showError(error)
      console.log('error', error);
      setLoading(false);
    }
  };

  return (
    <SafeAreaView
      style={[
        styles.outerContainer,
        { marginBottom: insets.bottom, paddingTop: insets.top },
      ]}
    >
      <Loader visible={loading} />
      <CustomHeader
        title="Emergency request"
        onBackPress={() => navigation.goBack()}
      />
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ padding: 20 }}
      >
        <Text style={styles.heading}>🚨 Emergency Request</Text>
        <Text style={styles.subHeading}>
          Fill in the details below to send an emergency request
        </Text>

        <View style={styles.card}>
          <DropDownBottomModal
            required={true}
            apiUrl={`${api_url}service-category-emergency`}
            multiple={false}
            perPage={10}
            placeholder="Select category"
            value={form.category_id || []}
            onChange={handleSelection}
          />
          <InputField
            label="Title"
            required={true}
            value={form.title}
            onChangeText={t => handleChange('title', t)}
          />
          <TextArea
            label="Message"
            value={form.message}
            onChangeText={t => handleChange('message', t)}
            placeholder="Write your message here..."
            iconType="material"
            iconName="message"
            required
            numberOfLines={6}
          />

          <PlacesAutocompleteModal
            visible={modalVisible}
            onClose={() => setModalVisible(false)}
            onLocationConfirm={handleLocationConfirm}
          />
          <TouchableOpacity
            style={styles.captureLocationButton}
            onPress={handleGetLocation}
          >
            <Icon
              type={Icons.MaterialIcons}
              name="gps-fixed"
              color={COLORS.darkGray}
              style={{ fontSize: 20 }}
            />

            <Text style={styles.captureLocationText}>
              Capture Current Location
            </Text>
          </TouchableOpacity>

          {location.latitude ? (
            <View style={{ marginTop: 20 }}>
              <TextArea
                label="Address"
                value={location.address}
                onChangeText={t => handleChangeLocation('address', t)}
                placeholder="Write your message here..."
                iconType="material"
                iconName="message"
                required
                numberOfLines={6}
              />
              <InputField
                label="Landmark"
                value={form.landmark}
                onChangeText={t => handleChange('landmark', t)}
              />
            </View>
          ) : null}

          <ImagePickerButton
            label="Click image"
            onSelect={(t: any) => handleChange('image', t)}
            width={512}
            height={512}
            name="Pick image"
          />
          {form.image && (
            <Image
              source={{ uri: form.image.uri }}
              resizeMode="contain"
              style={styles.preview}
            />
          )}
        </View>

        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
          <Text style={styles.submitText}>🚀 Submit</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const InputField = ({
  label,
  value,
  onChangeText,
  multiline = false,
  required = false,
  editable = 'no',
  numberOfLines = 1,
}: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  multiline?: boolean;
  required?: boolean;
  editable?: string;
  numberOfLines?: number;
}) => (
  <View style={{ marginBottom: 16 }}>
    <Text style={styles.label}>
      {label} {required && <Text style={styles.required}> *</Text>}
    </Text>
    <TextInput
      style={[styles.input, multiline && { height: numberOfLines * 24 + 20 }]}
      value={value}
      editable={editable == 'yes' ? false : true}
      placeholderTextColor={COLORS.gray}
      onChangeText={onChangeText}
      placeholder={`Enter ${label}`}
      multiline={multiline}
    />
  </View>
);

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingBottom: 80,
  },
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 6,
    color: '#111827',
  },
  subHeading: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 4,
  },
  label: {
    fontSize: responsiveFontSize(2.2),
    fontWeight: '600',
    marginBottom: 6,
    color: COLORS.dark,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.gray,
    borderRadius: 12,
    color: COLORS.dark,
    fontSize: responsiveFontSize(2.3),
    padding: Platform.OS === 'ios' ? 14 : 12,
  },
  imagePicker: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    marginBottom: 12,
  },
  imagePreview: {
    width: '100%',
    height: 180,
    borderRadius: 12,
    marginBottom: 16,
  },
  submitBtn: {
    backgroundColor: '#00AEEF',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    shadowColor: '#007AFF',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  submitText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  preview: {
    width: '100%',
    height: 250,
    borderRadius: 20,
  },
  required: {
    color: COLORS.danger,
  },
  captureLocationButton: {
    backgroundColor: COLORS.white,
    borderWidth: 2,
    borderColor: COLORS.gray,
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
  },

  captureLocationText: {
    color: COLORS.gray,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});
