import React, { useState } from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,SafeAreaView
} from 'react-native';
import TextField from '../../components/TextField';
import colors from '../../constants/colors';
import DropDown from '../../components/DropDownBottomModal';
import Header from '../../components/Header';
import ImagePickerButton from '../../components/ImagePickerButton';
import { validateForm } from './validation';
import { post } from '../../utils/network/Network';
import Loader from '../../components/Loader';
import { showSuccess } from '../../utils/Message';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ServiceAddScreen = () => {
  const [service_type_id, setService_type_id] = useState('');
  const [serviceCategory, setServiceCategory] = useState('');
  const [categoryImage, setCategoryImage] = useState('');
  const [bannerImage, setBannerImage] = useState('');
  const [isUpcoming, setIsUpcoming] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [loading,setLoading]=useState(false);
  const navigation:any = useNavigation();

const insets=useSafeAreaInsets();

  const handleSelection = (selectedItems:any) => {
    setService_type_id(selectedItems[0].id)
  };
  const addServiceCategory=async()=>{
    try {
     
      const isValid = validateForm([
        { field: 'service_type_id', value: service_type_id, message: 'Please select a Service Type' },
        { field: 'serviceCategory', value: serviceCategory, message: 'Service Category is required' },
        { field: 'categoryImage', value: categoryImage, message: 'Category Image is required' },
        { field: 'bannerImage', value: bannerImage, message: 'Banner Image is required' },
      ]);
      if (!isValid) return;
      setLoading(true);
      let formData = new FormData();
      formData.append('service_type_id', service_type_id);
      formData.append('service_category', serviceCategory);
      formData.append('is_upcoming', isUpcoming?'1':'0');
      formData.append('status', isActive?'0':'1');
  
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
      const response = await post('service/service-categories/store',formData);
      setLoading(false);
      if(response.data.status){
        showSuccess(response.data.message)
        navigation.navigate('ServiceList');
      }
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  }
  return (
   <SafeAreaView style={{flex:1,backgroundColor:colors.white,marginBottom:insets.bottom+70,paddingTop:insets.top}}>
     <Loader visible={loading} />
    <Header title='Add Service category' />
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <DropDown
         apiUrl="service/service-types" // ✅ API URL passed here
         multiple={false} // true = multi-select, false = single select
         placeholder="Select Category Type"
         onChange={handleSelection}
         defaultValue={[]} // Can pass default IDs here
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
      <ImagePickerButton onSelect={setCategoryImage} width={512} height={512} name="Pick Category Icon"  />
      {categoryImage && (
        <Image source={{ uri: categoryImage.uri }} style={styles.preview} />
      )}

      <Text style={styles.label}>Banner Image</Text>
      <ImagePickerButton onSelect={setBannerImage} width={1015} height={517} name="Pick Banner Image"  />
      {bannerImage && (
        <Image source={{ uri: bannerImage.uri }}  style={styles.preview} />
      )}

      <View style={styles.toggleRow}>
        <Text style={styles.label}>Upcoming</Text>
        <Switch value={isUpcoming} onValueChange={setIsUpcoming} trackColor={{ false: colors.gray, true: colors.primary }} />
      </View>

      <View style={styles.toggleRow}>
        <Text style={styles.label}>Status</Text>
        <Switch value={isActive} onValueChange={setIsActive} trackColor={{ false: colors.danger, true: colors.success }} />
      </View>

      <TouchableOpacity onPress={()=>addServiceCategory()} style={styles.button}>
        <Text style={styles.buttonText}>Submit</Text>
      </TouchableOpacity>
    </ScrollView>
    </SafeAreaView> 
  );
};

export default ServiceAddScreen;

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
    marginVertical:17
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
    width: 200,
    height: 200,
    marginTop: 10,
    borderRadius: 8,
  }
});
