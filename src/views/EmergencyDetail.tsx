// screens/RequestViewScreen.js
import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Modal,
  Platform,
  Dimensions,
  TouchableOpacity,
  SafeAreaView,
  Linking
} from "react-native";
import { useNavigation,CommonActions } from "@react-navigation/native";

import { useRoute } from "@react-navigation/native";
import { responsiveFontSize } from "react-native-responsive-dimensions";

import LottieView from "lottie-react-native";
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ucfirst } from "../utils/UcWords";
import { img_url } from "../config/Constants";
import CustomHeader from "../components/CustomHeader";
import Loader from "../components/Loader";
import { get } from "../components/axios";
import COLORS from "./chat/component/Colors";

const { width, height } = Dimensions.get("window");
const EmergencyDetail = () => {
  const animation = useRef(null);
     const route = useRoute();
     const { request }:any = route.params;
   
     const [addressJson,setAddressJson]=useState<any>('')
 const [requiredId]=useState(request.id);
  const navigation:any = useNavigation();
  const [visible, setVisible] = useState(false);
  const [loader_view, setLodaer] = useState(false);
  const [data,setData]=useState<any>([]);

const insets=useSafeAreaInsets();

  const zoomImage=()=>{
    setVisible(!visible)
  }
     const goToHome = () => {
       navigation.dispatch(
         CommonActions.reset({
           index: 0,
           routes: [{ name: 'Home' }],
         })
       );
     };
     async function fetchEmergencyDetail(){
        try {
            setLodaer(true);
        const result = await get(`emergency-request/emergency-request-detail/${requiredId}`);
        console.log(result.data.data)
        setData(result.data.data);
        setAddressJson(JSON.parse(result.data.data.address))
        setLodaer(false);  
        } catch (error) {
            setLodaer(false);  
            console.log(error)
        }
      
     }
  useEffect(()=>{
    fetchEmergencyDetail()
  },[])
  

  return (
    <SafeAreaView style={{backgroundColor:COLORS.white,flex:1,marginBottom:insets.bottom,paddingTop:insets.top}}>
       <CustomHeader title='Emergency request view' onBackPress={() => navigation.goBack()} />
        <Loader visible={loader_view} />
    <ScrollView contentContainerStyle={styles.container}>
    <View style={styles.animationContainer}>
    <LottieView 
        ref={animation}
        source={require('./Emergency/success/success.json')}
        autoPlay
        loop={true}
        style={{ width: 200, height: 200 }}
      />
      </View>
      
      <View style={styles.card}>
        <Text style={styles.title}>{ucfirst(data.title)}</Text>
        <Text style={styles.desc}>{ucfirst(data.message)}</Text>
          <TouchableOpacity style={{marginVertical:10}} onPress={()=>zoomImage()}>
            <Image resizeMode='contain' source={{ uri: request.image }} style={styles.image} />
          </TouchableOpacity>
        <View style={[styles.metaRow,{marginTop:10}]}>
          <Text style={styles.metaLabel}>📍 Location:</Text>
          <Text style={[styles.metaValue,{width:'75%'}]}>{addressJson.address}</Text>
        </View>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>📅 Date:</Text>
          <Text style={styles.metaValue}>{data.formatted_date}</Text>
        </View>
        
        <TouchableOpacity style={styles.button} onPress={goToHome}>
             <Text style={styles.buttonText}>Go to Home</Text>
           </TouchableOpacity>
           <View style={{height:60}}/>
      </View>
        <Modal visible={visible} transparent={true}>
            <View style={styles.modalContainer}>
              <View style={{marginHorizontal:10}}>
              <ScrollView
                maximumZoomScale={5}
                minimumZoomScale={1}
                contentContainerStyle={styles.scrollContainer}
              >
                <Image
                  source={{ uri: request.image }}
                  style={styles.fullImage}
                  resizeMode="contain"
                />
              </ScrollView>

              {/* Close button */}
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setVisible(false)}
              >
                <Text style={styles.closeText}>✕</Text>
              </TouchableOpacity>
              </View>
            </View>
       </Modal>
  
    </ScrollView>
    </SafeAreaView> 
  );
};

export default EmergencyDetail;

const styles = StyleSheet.create({
    container: {
      flexGrow: 1,
      backgroundColor: COLORS.white,
      padding: 10,
      paddingBottom: 40,
    },
    card: {
      backgroundColor: COLORS.white,
      borderRadius: 16,
      padding: 16,
      marginBottom: 20,
      shadowColor: COLORS.dark,
      shadowOpacity: 0.05,
      shadowRadius: 6,
      elevation: 3,
    },
    title: {
      fontSize: responsiveFontSize(2.5),
      fontWeight: "700",
      color: COLORS.dark,
      marginBottom: 8,
    },
    desc: {
      fontSize: responsiveFontSize(2.2),
      color: COLORS.dark,
      marginBottom: 12,
      lineHeight: 20,
    },
    imageRow: {
      flexDirection: "row",
      marginBottom: 15,
    },
    image: {
      width: 240,
      height: 150,
      backgroundColor:COLORS.grey,
      borderRadius: 10,
      marginRight: 10,
    },
    metaRow: {
      flexDirection: "row",
      marginBottom: 20,
    },
    metaLabel: {
      fontSize: responsiveFontSize(2.2),
      fontWeight: "600",
      color: COLORS.dark,
      marginRight: 6,
    },
    metaValue: {
      fontSize: responsiveFontSize(2.2),
      color: COLORS.dark,
      flexShrink: 1,
    },
    status: {
      fontSize: 14,
      fontWeight: "600",
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 8,
    },
  
    message: {
      fontSize: 16,
      color: COLORS.dark,
      textAlign: 'center',
      lineHeight: 24,
      marginBottom: 32,
      paddingHorizontal: 10,
      },
 
   
    btnText: {
      textAlign: "center",
      color: COLORS.white,
      fontSize: 17,
      fontWeight: "600",
    },
    thumbnail: {
      width: 150,
      height: 150,
      borderRadius: 10,
    },
    modalContainer: {
      flex: 1,
      backgroundColor: COLORS.transprant,
      justifyContent: 'center',
      alignItems: 'center',
    },
    scrollContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    fullImage: {
      width: width,
      height: height,
    },
    closeButton: {
      position: 'absolute',
      top: 40,
      right: 20,
      width:50,
      height:50,
      backgroundColor: COLORS.dark,
      justifyContent:'center',
      alignItems:'center',
      borderRadius: 25,
    },
    closeText: {
      fontSize: responsiveFontSize(3.1),
      color: COLORS.white,
      fontWeight:'bold',
    },
    animationContainer: {
     alignItems:'center',
     justifyContent:'center'
    },
    lottie: {
      width: 180,
      height: 180,
    },
    button: {
      marginTop:7,
      backgroundColor:COLORS.green,
      paddingVertical: 12,
      paddingHorizontal: 30,
      borderRadius: 10,
      alignItems:'center',
      justifyContent:'center'
    },
    buttonText: {
      color: COLORS.white,
      fontSize: 16,
    },
  });
  