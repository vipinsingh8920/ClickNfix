import {View,StyleSheet,TouchableOpacity} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import React from 'react';
import {responsiveFontSize } from 'react-native-responsive-dimensions';
import colors from '../../constants/colors';

  const renderCustomSend = (props:any,onSendEmptyMessage:any) => {
   
    const {text, onSend} = props
    return (
        <View
          style={{ flexDirection: 'row', alignItems: 'center', height: 50,marginHorizontal:5 }}>
          <TouchableOpacity onPress= {
              ()=>{
                 if (text && onSend) {
                     onSend({ text: text.trim()}, true);
               }else{
                onSendEmptyMessage();
               }
               }
              }>
           <FontAwesome name="send" size={responsiveFontSize(3.4)} color={colors.primary} />
          </TouchableOpacity>

         
        </View>
      );
  }

  const styles = StyleSheet.create({
    sendButton: {
      marginRight: 10,
      marginBottom: 5,
    },
  });

  export default renderCustomSend;