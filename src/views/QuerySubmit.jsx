import React, { useState } from 'react';
import { StyleSheet, Text, Image, View, SafeAreaView, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import * as colors from '../assets/css/Colors';
import { bold, regular , img_url, api_url, create_enquiryg } from '../config/Constants';
import { useRoute, useNavigation, CommonActions } from '@react-navigation/native';
import axios from 'axios';
import Loader  from '../components/Loader';
import { StatusBar } from '../components/StatusBar';
import CustomHeader from '../components/CustomHeader';
import TextArea from '../components/TextArea';
import { showError, showSuccess } from '../utils/Message';
import COLORS from '../components/Colors';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


const QuerySubmit = (props) => {
  const navigation = useNavigation();
  const route = useRoute();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(route.params.data);
  const [submit_query, setSubmitQuery] = useState("");

  const insets=useSafeAreaInsets();

const call_query = async () => {
   if(submit_query.trim()==""){
    showError('The query field is required.')
    return false;
   }
    setLoading(true);
    await axios({
      method: "post",
      url: api_url + create_enquiryg, 
      data:{ customer_id:global.id, service_category_id:data.id, enquiry:submit_query }
    })
    .then(async (response) => {
         showSuccess(response.data.message)
          setLoading(false);
          setSubmitQuery('')
          navigation.navigate('Home',{screen:'QueryList'});
    })
    .catch(async(error) => {
      setLoading(false);
      showError(error)
    });
  }



  return (
    <SafeAreaView style={{backgroundColor:colors.theme_fg_three, flex:1,marginBottom:insets.bottom,paddingTop:insets.top}}>
      <StatusBar/>
      <CustomHeader title='Query Submit' onBackPress={() => navigation.goBack()} />
        <ScrollView>
        <Loader visible={loading} />
            <View style={{ flexDirection:'row', alignItems:'center', justifyContent:'center'}}>
            <View style={styles.notification_img}>
                <Image
                style= {{flex:1 , width: undefined, height: undefined}}
                source={{uri: img_url + data.banner_image}}
                />
            </View>
            </View>
            <View style={{ padding:10 }}>
                <View style={{ flexDirection:'row'}}>
                    <View style={{ width:'20%' }}>
                        <Image style={{ height: 50, width: 50, borderRadius:10 }} source={{ uri: img_url+data.category_icon}} />
                    </View> 
                    <View style={{ alignItems:'center', justifyContent:'center'}}>
                        <Text style={styles.notification_title}>{data.service_category}</Text>
                    </View>
                </View>
            </View>
            <View style={styles.textFieldcontainer}>
             
                <TextArea
            label="Query"
            value={submit_query}
            onChangeText={text => setSubmitQuery(text)}
            placeholder="Enter Your Query Here....."
            iconType="material"
            iconName="message"
            required
            numberOfLines={6}
          />
            </View>
        </ScrollView>
        <View style={{padding:10}}>
        <TouchableOpacity activeOpacity={1} onPress={call_query}  style={styles.button}>
            <Text style={{ color:COLORS.white, fontFamily:bold, fontSize:responsiveFontSize(2)}}>Submit Query</Text>
        </TouchableOpacity>
        </View>
    </SafeAreaView>
  );
}

export default QuerySubmit;

const styles = StyleSheet.create({
  margin_10:{
    margin:10
  },
  notification_title:{
    alignSelf:'center', 
    color:colors.theme_fg_two,
    fontSize:20,
    fontFamily:bold
  },
  notification_img:{
    height:180, 
    width:'100%'
  },
  textFieldcontainer: {
    marginTop:10,
    flex: 1,
    borderRadius: 10,
    marginTop: 5,
    marginBottom: 5,
    height: 300,
    padding:10,
  },
  textField: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    height: 300,
    backgroundColor:colors.bg_grey,
    fontSize:14,
    color:colors.theme_fg_two
  },
  button: {
    paddingTop: 10,
    paddingBottom: 10,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor:colors.theme_bg,
  },
});
