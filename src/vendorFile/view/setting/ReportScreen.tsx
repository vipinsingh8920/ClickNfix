import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from "react-native";

import { responsiveFontSize } from "react-native-responsive-dimensions";

 // ✅ your component
import colors from "../../constants/colors";
import TextField from "../../components/TextField";
import TextArea from "../../components/TextArea";
import Header from "../../components/Header";
import { showError, showSuccess } from "../../utils/Message";
import Loader from "../../components/Loader";
import { post } from "../../utils/network/Network";
import { UcWords } from "../../utils/UcWords";
import COLORS from "../chat/component/Colors";
import { AsyncGet } from "../../utils/AsyncGetSet";
import { useSafeAreaInsets } from "react-native-safe-area-context";
const ReportScreen: React.FC = () => {
  useEffect(() => {
    let isMounted = true;
    const loadData = async () => {
      setLoading(true);
     const userName = await AsyncGet('userDetail', 'array');
     setName(UcWords(userName.user.name))
     setLoading(false);
    };
  
    loadData();
  
    return () => {
      isMounted = false; 
    };
  }, []);

  const [loading,setLoading]=useState(false)
  const [name, setName] = useState();
  const [mobile, setMobile] = useState("");
  const [message, setMessage] = useState("");

  const insets=useSafeAreaInsets();

  const handleSubmit = async () => {
    if (!name || !mobile || !message) {
      showError("⚠️ Please fill in all fields.");
      return;
    }
  
    if (mobile.trim().length !== 10 || !/^\d{10}$/.test(mobile.trim())) {
      showError("📱 Please enter a valid 10-digit mobile number.");
      return;
    }
  
    try {
      setLoading(true);
      const result = await post('vendor/save-report', {
        name: name,
        mobile: mobile,
        message: message,
      });
  
      setLoading(false);
      showSuccess(result.data.message);
  
      setMobile("");
      setMessage("");
    } catch (error) {
      console.warn(error);
      setLoading(false);
      showError("❌ Something went wrong. Please try again.");
    }
  };
  

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor:COLORS.white,paddingBottom:insets.bottom,paddingTop:insets.top }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Header title="Report" />
      <Loader visible={loading} />
      <ScrollView contentContainerStyle={styles.container}>

        {/* Form with TextField */}
        <View style={styles.form}>
          <TextField
            label="Name"
            value={name}
            onChangeText={setName}
            placeholder="Enter your name"
            iconType="ionicon"
            iconName="person"
            editable="yes"
            required
          />

          <TextField
            label="Mobile Number"
            value={mobile}
            onChangeText={setMobile}
            placeholder="Enter your mobile number"
            keyboardType="phone-pad"
            iconType="ionicon"
            iconName="call"
            required
          />
          <TextArea
          label="Message"
          value={message}
          onChangeText={setMessage}
          placeholder="Write your message here..."
          iconType="material"
          iconName="message"
          required
          numberOfLines={6}
        />

          {/* Submit */}
          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Submit</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default ReportScreen;

const styles = StyleSheet.create({
  container: { padding: 16 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginBottom: 20,
  },
  headerTitle: {
    color: "#fff",
    fontSize: responsiveFontSize(2.5),
    fontWeight: "600",
    marginLeft: 10,
  },
  form: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: responsiveFontSize(2.2),
    fontWeight: "600",
  },
});
