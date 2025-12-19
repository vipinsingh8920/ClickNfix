import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from "react-native";
import TextField from "../../components/TextField";
import COLORS from "../chat/component/Colors";
import Header from "../../components/Header";
import { showError, showSuccess } from "../../utils/Message";
import { useNavigation, useRoute } from "@react-navigation/native";
import { responsiveFontSize } from "react-native-responsive-dimensions";
import TextArea from "../../components/TextArea";
import { post } from "../../utils/network/Network";
import Loader from "../../components/Loader";
import { useSafeAreaInsets } from "react-native-safe-area-context";
// Example JSON request object


const SendQuotationScreen = () => {
  const route = useRoute();
  const { request }:any = route.params;
  const addressJson=JSON.parse(request.address)
  const navigation:any = useNavigation();
 // const request = sampleRequest; // use this JSON object
  const [time, setTime] = useState(""); // in minutes
  const [price, setPrice] = useState(""); // in EURO
  const [note, setNotes] = useState("");
  const[loading,setLoading]=useState(false);
  const insets=useSafeAreaInsets();

const submitForm = async()=>{

  const quotationData = {
    requestId: request.id,
    eta_minutes:time,
    price,
    note
  };
    console.log(quotationData)
  try {
    setLoading(true);
    const result = await post('emergency-request/vendor-quotation',quotationData);

    if(result.data.success){
      showSuccess(result.data.message)
      setLoading(false);
      navigation.navigate('RequestsListScreen');
      return false;
    }
    else{
      showError(result.data.message)
      setLoading(false);
      return false;
    }
  } catch (error) {
    setLoading(false);
    console.log(error);
  }
}

  const handleSubmit = async() => {

    if (!time || !price) {
      showError("Please enter both time and price.");
      return;
    }
  
      Alert.alert(
        "Confirmation",
        "You can’t edit the quotation, and it can only be sent once.",
        [
          { text: "Cancel", style: "cancel" },
          { text: "OK", onPress: () => submitForm() }
        ]
      );
  
    // In a real app, navigate back or reset form
    setTime("");
    setPrice("");
    setNotes("");
  };

  return (
    <SafeAreaView style={{backgroundColor:COLORS.white,flex:1,paddingBottom:insets.bottom,paddingTop:insets.top}}>
        <Header title="Send Quitation" />
        <Loader visible={loading} />
    <ScrollView contentContainerStyle={styles.container}>
     

      {/* Request Info */}
      <View style={styles.card}>
        <Text style={styles.label}>Request Title</Text>
        <Text style={styles.value}>{request.title}</Text>

        <Text style={styles.label}>Description</Text>
        <Text style={styles.value}>{request.message}</Text>

        <Text style={styles.label}>Location</Text>
        <Text style={styles.value}>{addressJson.address}</Text>

        <Text style={styles.label}>Date</Text>
        <Text style={styles.value}>{request.created_at}</Text>
      </View>

      {/* Inputs */}
      <View style={styles.inputCard}>
         <TextField
              label="Time (in minutes)"
              value={time}
              required
              onChangeText={text =>
              setTime(text)}
              placeholder="Enter estimated time"
              iconName="access-time"
              keyboardType="numeric"
             
            />
          <TextField
              label="Price (€)"
              value={price}
              required
              onChangeText={text =>
              setPrice(text)}
              placeholder="Enter price in EURO"
              iconName="euro"
              keyboardType="numeric"
            />
         <TextArea
            label="Note"
            value={note}
            onChangeText={setNotes}
            placeholder="Write your note here..."
            iconType="material"
            iconName="message"
            numberOfLines={6}
          />
      </View>

      <TouchableOpacity style={styles.primaryBtn} onPress={handleSubmit}>
        <Text style={styles.btnText}>Send Quotation</Text>
      </TouchableOpacity>
    </ScrollView>
    </SafeAreaView>
  );
};

export default SendQuotationScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: COLORS.white,
    padding: 20,
    paddingBottom: 100,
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
  label: {
    fontSize:  responsiveFontSize(2.5),
    fontWeight: "600",
    color: COLORS.darkGray,
    marginTop: 10,
  },
  value: {
    fontSize: responsiveFontSize(2.2),
    color: COLORS.darkGray,
    marginTop: 4,
  },
  inputCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    shadowColor: COLORS.white,
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },

  primaryBtn: {
    backgroundColor:COLORS.primary,
    borderRadius: 16,
    paddingVertical: 16,
    shadowColor: COLORS.grey,
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  btnText: {
    textAlign: "center",
    color: COLORS.white,
    fontSize: 17,
    fontWeight: "600",
  },
});
