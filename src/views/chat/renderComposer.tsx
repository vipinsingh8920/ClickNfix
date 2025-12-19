import { Composer } from 'react-native-gifted-chat';
import * as colors from '../../assets/css/Colors';
   const renderComposer = (props:any) => {
  return (
    <Composer
      {...props}
      textInputProps={{
        multiline: true,
        style: {
          paddingTop: 7,
          paddingHorizontal: 12,
          fontSize: 16,
          marginTop:10,
          marginBottom:2,
          marginLeft:10,
          maxHeight: 150, 
          minHeight:'6%',
          borderColor:colors.theme_fg,
          borderWidth:1,
          borderRadius:10,
          color:'#000',
          width:'76%',
        },
      }}
    />
  );
};

export default renderComposer;