import React from 'react';
import { Alert, TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import ImagePicker, { Image as PickerImage } from 'react-native-image-crop-picker';
import Octicons from 'react-native-vector-icons/Octicons';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import { requestImagePermissions } from '../utils/PermissionsAndroid';
import COLORS from './Colors';

type FileType = {
  uri: string;
  type: string; 
  name: string;
};

type Props = {
  onSelect: (file: FileType) => void;
  label:string,
  required?:boolean
  name:string,
  width:number,
  height:number,
  borderRads?:number,
  type?:string,
  size?:string,
};

const ImagePickerButton: React.FC<Props> = ({ onSelect,label,required,name,width=800,height=800,borderRads=10,type="image",size="full" }) => {
  const pickFromCamera = async () => {
    try {
      if(size=="full"){
      const img: PickerImage = await ImagePicker.openCamera({
        cropping: true,
        compressImageQuality: 0.8,
        mediaType: 'photo',
      });
      onSelect({
        uri: img.path,
        type: img.mime || 'image/jpeg',
        name: `camera_${Date.now()}.${img.mime?.split('/')[1] || 'jpg'}`
      });
    }else{
      const img: PickerImage = await ImagePicker.openCamera({
        cropping: true,
        width:width,
        height:height,
        compressImageQuality: 0.8,
        mediaType: 'photo',
      });
      onSelect({
        uri: img.path,
        type: img.mime || 'image/jpeg',
        name: `camera_${Date.now()}.${img.mime?.split('/')[1] || 'jpg'}`
      });
    }

     
    } catch (err) {
      console.log('Camera cancelled or failed', err);
    }
  };

  const pickFromGallery = async () => {
    try {
      if(size=="full"){
      const img: PickerImage = await ImagePicker.openPicker({
        cropping: true,
        compressImageQuality: 0.8,
        mediaType: 'photo',
      });

      onSelect({
        uri: img.path,
        type: img.mime || 'image/jpeg',
        name: `gallery_${Date.now()}.${img.mime?.split('/')[1] || 'jpg'}`
      });
    }else{
      const img: PickerImage = await ImagePicker.openPicker({
        cropping: true,
        width:width,
        height:height,
        compressImageQuality: 0.8,
        mediaType: 'photo',
      });

      onSelect({
        uri: img.path,
        type: img.mime || 'image/jpeg',
        name: `gallery_${Date.now()}.${img.mime?.split('/')[1] || 'jpg'}`
      });
    }
    } catch (err) {
      console.log('Gallery selection cancelled or failed', err);
    }
  };

  const chooseOption = async() => {
    const hasPermission = await requestImagePermissions();
      if (!hasPermission) {
        Alert.alert(
          "Permission Denied",
          "Please enable camera and storage permissions in settings."
        );
        return;
      }
  
    Alert.alert(
        "Select Image",
        "Choose an option",
        [
          { text: "📷 Camera", onPress: pickFromCamera },
          { text: "🖼️ Gallery", onPress: pickFromGallery },
          { text: "Cancel", style: "cancel" }
        ]
      );
  };
   if(type=="image"){
  return (
    <>
     <Text style={styles.label}>
            {label}
            {required && <Text style={styles.required}> *</Text>}
      </Text>
    <TouchableOpacity style={[styles.button,{borderRadius: borderRads}]} onPress={chooseOption}>
     
      <Text style={styles.text}>📷 {name}</Text>
    </TouchableOpacity>
    </>
  );
}else{
  return (
    <>
      <TouchableOpacity onPress={chooseOption}>
                   <View style={styles.editIcon}>
                     <Octicons name="pencil" size={18} color="#fff" />
                   </View>
               </TouchableOpacity>
    </>
  );
}
};

export default ImagePickerButton;

const styles = StyleSheet.create({
  button: {
    height: 100,
    borderWidth: 1,
    borderColor: COLORS.gray,
    marginBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
  },
  text: {
    color: COLORS.gray,
    fontSize: responsiveFontSize(2.2)
  },
  editIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    padding: 6,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  required: {
        color: COLORS.danger
      },
  label: { color: COLORS.dark, marginBottom: 6,fontWeight:'500',fontSize: responsiveFontSize(2.2) },
});
