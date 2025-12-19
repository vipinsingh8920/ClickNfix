import React, { useState, useEffect } from 'react';
import { View, Text, SafeAreaView, StyleSheet, FlatList, Image, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { bold, regular, get_enquiries, api_url, query, query_lottie, query_lottie_2, no_data, no_internet, add_query, location } from '../config/Constants';
import * as colors from '../assets/css/Colors';
import Loader from '../components/Loader';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import { StatusBar } from '../components/StatusBar';
import DropShadow from "react-native-drop-shadow";
import NetInfo from "@react-native-community/netinfo";
import { showError } from '../utils/Message';
import { useSafeAreaInsets } from 'react-native-safe-area-context';



const QueryList = () => {
	const navigation = useNavigation();
	const [loading, setLoading] = useState(false);
	const [query_list, setQueryList] = useState([]);

	const insets=useSafeAreaInsets();

	useEffect(() => {
		const unsubscribe = navigation.addListener('focus', async () => {
			get_enquiries_list();
		});
		return unsubscribe;
	}, []);

	const get_enquiries_list = async () => {
		
		setLoading(true);
		await axios({
			method: "post",
			url: api_url + get_enquiries,
			data: { customer_id: global.id }
		})
			.then(async (response) => {
				setLoading(false);
				setQueryList(response.data.result);
			})
			.catch(async (error) => {
				setLoading(false);
				showError('Sorry, something went wrong!')
			});
	}

	useEffect(() => {
		const checkConnection = () => {
			NetInfo.fetch().then((state) => {
				if (!state.isConnected) {
					navigation.navigate("NoInternet");
				}
			});
		};

		// Call the function immediately
		checkConnection();

		// Set up interval to call it every 10 seconds
		const interval = setInterval(checkConnection, 5000); // 10 seconds

		// Cleanup on unmount
		return () => clearInterval(interval);
	}, []);

	const navigate_query_submit = () => {
		 if (!global.id){
			  Alert.alert("Login required", "Please log in to continue!", [
				{
				  text: "OK",
				  onPress: () => navigation.navigate("CheckPhone"),
				},
			  ]);
			}
			else{
		navigation.navigate("QueryServiceList");
		  }
	}
	const renderItem = ({ item,index }) => (
		<DropShadow
			style={{
				margin: 5,
				shadowColor: "#000",
				elevation: 5,
				shadowOffset: {
					width: 0,
					height: 0,
				},
				shadowOpacity: 0.2,
				shadowRadius: 2,
			}}
		>
			<View style={{ padding: 10, flexDirection: 'row', borderRadius: 10, backgroundColor: colors.theme_fg_three }}>
				<View style={{ width: '20%' }}>
					<View style={{ width: '20%', justifyContent: 'center', alignItems: 'flex-start' }}>
						<Image style={{ height: 50, width: 50, borderRadius: 10 }} source={query} />
					</View>
				</View>
				<View style={{ width: '50%' }}>
					<Text style={{ fontSize: 14, color: colors.theme_fg_two, fontFamily: bold }}>{item.service_category} #{index+1}</Text>
					<View style={{ margin: 3 }} />
					<Text numberOfLines={2} style={{ fontSize: 12, color: colors.success, fontFamily: regular }}>{item.enquiry}</Text>
					<View style={{ margin: 5 }} />
				</View>
			</View>
		</DropShadow>
	);

	return (
		<SafeAreaView style={[styles.container,{marginBottom:insets.bottom,paddingTop:insets.top}]}>
			<StatusBar />
			<ScrollView style={{ padding: 10 }} showsVerticalScrollIndicator={false}>
			<Loader visible={loading} />
				<View style={{ margin: 6, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexDirection: 'row' }}>
					<Text style={{ fontFamily: bold, color: colors.theme_fg_two, fontSize: 20 }}>My Query</Text>
					<TouchableOpacity activeOpacity={1} onPress={navigate_query_submit} style={{}}>
						<Text style={{ fontFamily: bold, color: colors.theme_fg_two, fontSize: 15, borderColor: colors.theme_fg, borderRadius: 10, borderWidth: 1, padding: 10 }}>Add Query</Text>
					</TouchableOpacity>
				</View>
				{query_list.length > 0 ?
					<View>
						
						<FlatList
							data={query_list}
							renderItem={renderItem}
							keyExtractor={item => item.id}
						/>
						<View style={{ margin: 50 }} />
					</View>
					:
					<View style={{ width: '100%', height: '85%', marginTop: 30, justifyContent:'center', alignItems:'center',  }}>
					{/* <LottieView
						style={styles.lottie}
							speed={0.8}
				 			source={query_lottie} // Replace with your Lottie file path
							autoPlay
							loop
						/> */}
					<Image source={add_query} style={styles.queryImg} />
					<Text style={{ fontFamily: bold, color: colors.theme_fg_two, fontSize: 20, textAlign: 'center',marginTop:-30 }}>Add Your Query...</Text>
				</View>
				}
			</ScrollView>
		</SafeAreaView>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: 'flex-start',
		backgroundColor: colors.light_blue,
	},
	lottie: {
		height: 400,
		width: 350,
		marginTop: 80,
	},
	queryImg: {
		height:500,
		width:700
		// resizeMode: 'contain',
	},
});

export default QueryList;