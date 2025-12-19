import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Switch, View, Text, Image } from 'react-native';
import TextField from '../../../../components/TextField';
import colors from '../../../../constants/colors';
import ImagePickerButton from '../../../../components/ImagePickerButton';
import DropDownBottomModal from '../../../../components/DropDownBottomModal';

interface InfoType {
  service_category_id?: string;
  serviceName?: string;
  serviceImage?: string;
  marketPrice?: string;
  actualPrice?: string;
  serviceDuration?: string;
  status?: string;
}

interface Step3IncludesProps {
  data?: InfoType;
  onChange: (includes: InfoType) => void;
}
interface Option {
  id: number;
  label: string;
}
const Step1Info: React.FC<Step3IncludesProps> = ({ data, onChange }) => {
  const [info, setInfo] = useState<InfoType>(data || {});
  const [isActive, setIsActive] = useState(true);
 console.log(info)
  // 🔹 keep status in sync with switch
  useEffect(() => {
    setInfo(prev => {
      const updated = { ...prev, status: isActive ? '0' : '1' };
      onChange(updated);
      return updated;
    });
  }, [isActive]);

  // 🔹 update local state and notify parent
  const handleChange = (key: keyof InfoType, value: string) => {
    setInfo(prev => {
      const updated = { ...prev, [key]: value };
      onChange(updated);
      return updated;
    });
  };

  const handleSwitchChange = () => {
    setIsActive(!isActive);
  };
  const handleImagePicker=(item:any)=>{
    setInfo(prev => {
      const updated = { ...prev, 'serviceImage': item };
      onChange(updated);
      return updated;
    });
  }

  const handleSelection = (selectedItems:any) => {
    setInfo(prev => {
      const updated = { ...prev, 'service_type_id': selectedItems};
      onChange(updated);
      return updated;
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <DropDownBottomModal
          required={true}
          apiUrl={`service/service-category`} // Android emulator
          multiple={false}                                   
          perPage={10}
          disabled={true}
          placeholder="Select category"
          value={info.service_type_id||[]}
          onChange={handleSelection}
        />

      <TextField
        label="Service Name"
        value={info.serviceName || ''}
        onChangeText={text => handleChange('serviceName', text)}
        placeholder="Enter service name"
        iconName="tag"
        iconType="material"
        required={true}
      />

    
      <ImagePickerButton label={'Service Image'} required={true} onSelect={handleImagePicker} width={512} height={512} name="Pick Service Image"  />
      {info.serviceImage && (
        <Image source={{ uri: info.serviceImage.uri||info.serviceImage}} style={styles.preview} />
      )}
      
      <TextField
        label="Market Price"
        value={info.marketPrice || ''}
        onChangeText={text => handleChange('marketPrice', text)}
        placeholder="Enter market price"
        keyboardType="numeric"
        iconType="FontAwesome"
        iconName="inr"
        required={true}
      />
      <TextField
        label="Actual Price"
        value={info.actualPrice || ''}
        onChangeText={text => handleChange('actualPrice', text)}
        placeholder="Enter actual price"
        keyboardType="numeric"
        iconType="FontAwesome"
        iconName="inr"
        required={true}
      />
      <TextField
        label="Service Duration (mins)"
        value={info.serviceDuration || ''}
        onChangeText={text => handleChange('serviceDuration', text)}
        placeholder="Enter duration"
        keyboardType="numeric"
        iconName="timer"
        required={true}
      />
      <View style={styles.toggleRow}>
        <Text style={styles.label}>Status</Text>
        <Switch
          value={isActive}
          onValueChange={handleSwitchChange}
          trackColor={{ false: colors.danger, true: colors.success }}
        />
      </View>
    </ScrollView>
  );
};

export default Step1Info;

const styles = StyleSheet.create({
  container: {},
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.secondary,
    marginBottom: 6,
  },
  preview: {
    width: 200,
    height: 200,
    marginTop: 10,
    borderRadius: 8,
  }
});
