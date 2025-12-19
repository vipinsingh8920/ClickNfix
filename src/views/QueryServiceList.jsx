import React, { useState, useEffect } from 'react';
import { View, Text, SafeAreaView, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { bold, api_url, get_service_categories, img_url } from '../config/Constants';
import * as colors from '../assets/css/Colors';
import Loader  from '../components/Loader';
import { useNavigation, useRoute } from '@react-navigation/native';
import axios from 'axios';
import Icon, { Icons } from '../components/Icons';
import { StatusBar } from '../components/StatusBar';
import DropShadow from "react-native-drop-shadow";
import CustomHeader from '../components/CustomHeader';
import COLORS from '../components/Colors';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import { showError } from '../utils/Message';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


const QueryServiceList = () =>{
	const navigation = useNavigation();
    const route = useRoute();
	const [loading, setLoading] = useState(false);
    const [service_name_list, setServiceNameList] = useState([]);

	const insets=useSafeAreaInsets();

	useEffect( () => {
		const unsubscribe = navigation.addListener('focus', async () => {
            get_enquiries_list();
		});
		return unsubscribe;
	},[]); 

	const get_enquiries_list = async () => {
	  setLoading(true);
	  await axios({
		method: "post",
		url: api_url + get_service_categories, 
	  })
	  .then(async (response) => {
			setLoading(false);
			setServiceNameList(response.data.result);
	  })
	  .catch(async(error) => {
		setLoading(false);
		showError('Sorry something went wrong')
	  });
	}

	const navigate_query_submit = (service_data) =>{
		navigation.navigate("QuerySubmit", {data:service_data})
	}

    // const renderItem = ({ item }) => (
	// 	<DropShadow
	// 	style={{
	// 	margin: 5,
	// 	shadowColor: "#000",
	// 	elevation: 5,
	// 	shadowOffset: {
	// 	  width: 0,
	// 	  height: 0,
	// 	},
	// 	shadowOpacity: 0.2,
	// 	shadowRadius: 2,
	// 	}}
	// 	>
    //             <TouchableOpacity activeOpacity={1} onPress={navigate_query_submit.bind(this,item)} style={{ width:'100%', padding:10, flexDirection:'row', justifyContent:'center', alignItems:'center', borderRadius: 10, backgroundColor: colors.theme_fg_three}}>
    //                 <View style={{ width:'20%' }}>
    //                     <Image style={{ height: 50, width: 50, borderRadius:10 }} source={{ uri: img_url+item.category_icon}} />
    //                 </View>  
    //                 <View style={{ width:'75%'}}>
    //                     <Text style={{ fontSize:14, color:colors.theme_fg_two, fontFamily:bold  }}>{item.service_category}</Text>
    //                     <View style={{ margin:3 }} />
    //                 </View>
    //                 <View style={{ width:'5%',justifyContent:'center', alignItems:'flex-end'}}>
    //                     <Icon type={Icons.Ionicons} name="chevron-forward-outline" color={COLORS.gray} style={{ fontSize:15 }} />
    //                 </View>  
    //             </TouchableOpacity>
	// 	</DropShadow>
	// );
    const renderItem=({item})=>(
		   <TouchableOpacity activeOpacity={1} onPress={navigate_query_submit.bind(this,item)} style={styles.card}>
			 <Image style={{ height: 50, width: 50, borderRadius:10 }} source={{ uri: img_url+item.category_icon}} />
			<View style={styles.textContainer}>
				<Text style={styles.name}>{item.service_category}</Text>
			</View>
			<Icon type={Icons.Ionicons} name="chevron-forward-outline" color={COLORS.gray} style={{ fontSize:responsiveFontSize(2.5) }} />
			</TouchableOpacity>
	)
	return(
		<SafeAreaView style={[styles.container,{marginBottom:insets.bottom,paddingTop:insets.top}]}>
			<StatusBar/>
		<CustomHeader title='Service list' 
		onBackPress={() => navigation.goBack()}
		/>	
			<View style={{ margin:5 }} />
    		<Loader visible={loading} />
			<FlatList
				data={service_name_list}
				renderItem={renderItem}
				keyExtractor={item => item.id}
			/>
		</SafeAreaView>
	)
}

const styles = StyleSheet.create({
	container: {
	  flex: 1,
	  backgroundColor:COLORS.white,
	  justifyContent: 'flex-start',
	},
	card: {
		flexDirection: 'row',
		alignItems: 'center',
		backgroundColor: COLORS.lightGray,
		marginVertical: 5,
		marginHorizontal:10,
		borderRadius: 12,
		padding: 12,
		shadowColor: COLORS.dark,
		shadowOpacity: 0.1,
		shadowRadius: 4,
		elevation: 2,
	  },
	  image: {
		width: 45,
		height: 45,
		borderRadius: 8,
		marginRight: 12,
	  },
	  textContainer: {
		flex: 1,
	  },
	  name: {
		fontSize: responsiveFontSize(2.1),
		marginLeft:7,
		fontWeight: '600',
		color: COLORS.dark,
	  },
  });

export default QueryServiceList;