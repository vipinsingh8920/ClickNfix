import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import colors from '../constants/colors';
import VectorIcon from '../utils/VectorIcon';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
type HeaderProps = {
  title: string;
  button?:any;
};

const Header: React.FC<HeaderProps> = ({ title,button }) => {
  const navigation = useNavigation<NativeStackNavigationProp<any>>();

  return (
    <View style={{backgroundColor: colors.white,borderBottomWidth: 1,
      borderBottomColor: colors.gray,flexDirection:'row',width:'100%',}}>
    <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.headerWrapper]}>
      <View style={styles.headerContent}>
        <View >
        <VectorIcon set="ionicon" name="arrow-back" size={responsiveFontSize(4)} color={colors.dark} />
        </View>
        <Text style={styles.headerTitle}>{title}</Text>
      </View>
    </TouchableOpacity>
     {button}
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
headerWrapper: {
  paddingBottom: 7,
  backgroundColor: colors.white,
},
serviceAddButton: {
  backgroundColor: colors.primary,
  padding: 10,
  borderRadius: 10,
  alignItems: 'center',
},
serviceAddText: {
  color: colors.white,
  fontSize: 18,
  fontWeight: '600',
},
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '600',
    marginLeft: 12,
    color: colors.dark,
  },
});
