import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import TextField from '../components/TextField';
import colors from '../constants/colors';

type Props = {
  title?: string;
  labelPrefix?: string;
};

const MAX_FIELDS = 5;

const DynamicTextFieldList: React.FC<Props> = ({ title = 'Dynamic Fields', labelPrefix = 'Field' }) => {
  const [fields, setFields] = useState<string[]>(['']);

  const handleAddField = () => {
    if (fields.length >= MAX_FIELDS) {
      Alert.alert('Limit Reached', `You can add up to ${MAX_FIELDS} fields only.`);
      return;
    }
    setFields([...fields, '']);
  };

  const handleRemoveField = (index: number) => {
    const newFields = [...fields];
    newFields.splice(index, 1);
    setFields(newFields);
  };

  const handleChange = (text: string, index: number) => {
    const newFields = [...fields];
    newFields[index] = text;
    setFields(newFields);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <View style={styles.addButtonContainer}>
        <TouchableOpacity style={styles.addIconButton} onPress={handleAddField}>
          <Icon name="plus" size={20} color={colors.white} />
        </TouchableOpacity>
      </View>

      {fields.map((value, index) => (
        <View key={index} style={styles.fieldContainer}>
          <View style={styles.inputRow}>
            <View style={styles.inputFlex}>
              <TextField
                label={`${labelPrefix} ${index + 1}`}
                placeholder={`Enter ${labelPrefix.toLowerCase()} ${index + 1}`}
                value={value}
                onChangeText={(text) => handleChange(text, index)}
              />
            </View>
            {fields.length > 1 && (
              <View style={styles.removeButtonWrapper}>
                <TouchableOpacity style={styles.removeButton} onPress={() => handleRemoveField(index)}>
                  <Text style={styles.removeButtonText}>×</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      ))}

      <View style={styles.addButtonContainer}>
        <TouchableOpacity style={styles.addButton} onPress={handleAddField}>
          <Text style={styles.addButtonText}>+ Add More</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default DynamicTextFieldList;

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 16,
  },
  fieldContainer: {
    marginBottom: 16,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  inputFlex: {
    flex: 1,
  },
  removeButtonWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 8,
  },
  removeButton: {
    width: 32,
    height: 32,
    backgroundColor: colors.danger,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeButtonText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '700',
  },
  addButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 16,
  },
  addButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  addButtonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '600',
  },
  addIconButton: {
    backgroundColor: colors.primary,
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
});
