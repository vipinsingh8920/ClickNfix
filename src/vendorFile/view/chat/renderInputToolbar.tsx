import {StyleSheet,} from 'react-native';
import {InputToolbar } from 'react-native-gifted-chat';
import { responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import COLORS from './component/Colors';


const renderInputToolbar = (props:any) => (
    <InputToolbar {...props}
      containerStyle={{
      backgroundColor: COLORS.white,
      borderTopWidth: 1,
      borderTopColor: COLORS.white,
      borderColor:  COLORS.white,
      borderRadius: responsiveWidth(4),
      marginBottom:5
    }}
  />
  );
  const styles = StyleSheet.create({
    sendButton: {
      marginRight: 10,
      marginBottom: 5,
    },
  });

  export default renderInputToolbar;