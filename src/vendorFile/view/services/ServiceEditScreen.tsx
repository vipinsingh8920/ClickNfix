import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
} from 'react-native';
import TextField from '../../components/TextField';
import colors from '../../constants/colors';
import DropDown from '../../components/DropDownBottomModal';
import Header from '../../components/Header';
import { useRoute } from '@react-navigation/native';
import ImagePickerButton from '../../components/ImagePickerButton';
import { post } from '../../utils/network/Network';
import { showSuccess } from '../../utils/Message';
import Loader from '../../components/Loader';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ServiceEditScreen = ({ navigation }) => {
  const route = useRoute();
  const { service }: any = route.params;
  const [loading, setLoading] = useState(false);
  const [serviceId] = useState(service.id);
  const [service_type_id, setService_type_id] = useState(
    service.service_type_id,
  );
  const [serviceCategory, setServiceCategory] = useState(
    service.service_category,
  );
  const [categoryImage, setCategoryImage] = useState('');
  const [bannerImage, setBannerImage] = useState('');
  const [isUpcoming, setIsUpcoming] = useState(
    service.is_upcoming == 0 ? false : true,
  );
  const [isActive, setIsActive] = useState(
    service.status == 'active' ? true : false,
  );
  const [EditcategoryImage, setEditcategoryImage] = useState(
    service.category_icon,
  );
  const [EditbannerImage, setEditbannerImage] = useState(service.banner_image);

  const insets = useSafeAreaInsets();

  const pickcategoryImage = async (setter: any) => {
    setEditcategoryImage('');
    setCategoryImage(setter);
  };
  const pickcategoryBanner = async (setter: any) => {
    setEditbannerImage('');
    setBannerImage(setter);
  };

  const handleSelection = (selectedItems: any) => {
    setService_type_id(selectedItems[0].id);
  };
  const updateServiceCategory = async () => {
    try {
      let formData = new FormData();
      formData.append('service_type_id', service_type_id);
      formData.append('service_category', serviceCategory);
      formData.append('is_upcoming', isUpcoming ? '1' : '0');
      formData.append('status', isActive ? '0' : '1');
      setLoading(true);
      if (categoryImage) {
        formData.append('category_icon', {
          uri: categoryImage.uri,
          type: categoryImage.type,
          name: categoryImage.fileName || 'category.jpg',
        });
      }
      if (bannerImage) {
        formData.append('banner_image', {
          uri: bannerImage.uri,
          type: bannerImage.type,
          name: bannerImage.fileName || 'banner.jpg',
        });
      }
      const response = await post(
        `service/service-categories/update/${serviceId}`,
        formData,
      );
      setLoading(false);
      if (response.data.status) {
        showSuccess(response.data.message);
        navigation.goBack();
      }
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.white,
        paddingTop: insets.top,
        paddingBottom: insets.bottom + 80,
      }}
    >
      <Header title="Edit Service category" />
      <Loader visible={loading} />
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <DropDown
          apiUrl="service/service-types" // ✅ API URL passed here
          multiple={false} // true = multi-select, false = single select
          placeholder="Select Category Type"
          onChange={handleSelection}
          defaultValue={[service_type_id]} // multiple default IDs
          defaultLabel={service.service_type.service_type}
          iconName="spa"
          label="Service type"
          iconType="material"
        />

        <TextField
          label="Service Category Name"
          iconName="category"
          iconType="material"
          placeholder="Service Category Name"
          value={serviceCategory}
          onChangeText={setServiceCategory}
        />

        <Text style={styles.label}>Category Image</Text>
        <ImagePickerButton
          onSelect={pickcategoryImage}
          width={512}
          height={512}
          name="Pick Category Icon"
        />
        {categoryImage && (
          <Image
            resizeMode="contain"
            source={{ uri: categoryImage.uri }}
            style={styles.preview}
          />
        )}
        {EditcategoryImage && (
          <Image source={{ uri: EditcategoryImage }} style={styles.preview} />
        )}

        <Text style={styles.label}>Banner Image</Text>
        <ImagePickerButton
          onSelect={pickcategoryBanner}
          name="Pick Banner Image"
          width={1015}
          height={517}
        />
        {bannerImage && (
          <Image
            resizeMode="contain"
            source={{ uri: bannerImage.uri }}
            style={styles.preview}
          />
        )}
        {EditbannerImage && (
          <Image source={{ uri: EditbannerImage }} style={styles.preview} />
        )}

        <View style={styles.toggleRow}>
          <Text style={styles.label}>Upcoming</Text>
          <Switch
            value={isUpcoming}
            onValueChange={setIsUpcoming}
            trackColor={{ false: colors.gray, true: colors.primary }}
          />
        </View>

        <View style={styles.toggleRow}>
          <Text style={styles.label}>Status</Text>
          <Switch
            value={isActive}
            onValueChange={setIsActive}
            trackColor={{ false: colors.danger, true: colors.success }}
          />
        </View>

        <TouchableOpacity
          onPress={() => updateServiceCategory()}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Update</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ServiceEditScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.primary,
    marginVertical: 17,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.secondary,
    marginBottom: 6,
  },
  imagePicker: {
    height: 100,
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: 10,
    marginBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  imageText: {
    color: colors.lightText,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 16,
  },
  preview: {
    width: '100%',
    height: 150,
    marginTop: 10,
    marginBottom: 10,
    borderRadius: 8,
  },
});
