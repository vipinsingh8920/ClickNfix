import { useEffect, useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import VectorIcon from '../../../utils/VectorIcon';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import colors from '../../../constants/colors';
import TextField from '../../../components/TextField';

interface Step3IncludesProps {
  data?: string[];
  onChange: (includes: string[]) => void;
}

const Step3Excludes:React.FC<Step3IncludesProps> = ({ data, onChange }) => {
  const [excludes, setExcludes] = useState(data || []);
  const [item, setItem] = useState('');

  useEffect(() => {
    onChange(excludes);
  }, [excludes]);

  const addItem = () => {
    if (item.trim()) {
      setExcludes([...excludes, item.trim()]);
      setItem('');
    }
  };

  const removeItem = (index:number) => {
    const updated = excludes.filter((_, i) => i !== index);
    setExcludes(updated);
  };

  return (
    <View>
      <TextField
       value={item}
       onChangeText={setItem}
       placeholder="Add excluded service"
       iconName="inbox" // or appropriate icon
       iconType="material"
     />
      <Button title="Add" onPress={addItem} />

      <FlatList
        data={excludes}
        keyExtractor={(it, idx) => idx.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.listRow}>
            <Text style={styles.listItem}>• {item}</Text>
            <TouchableOpacity onPress={() => removeItem(index)}>
              <VectorIcon
                set="feather"
                name="x"
                size={responsiveFontSize(3.7)}
                color={colors.danger}
              />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

export default Step3Excludes;

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginVertical: 10,
    borderRadius: 8,
  },
  listRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },
  listItem: {
    flex: 1,
    color:colors.dark,
    paddingRight: 10,
  },
});
