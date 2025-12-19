import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Switch,
  ScrollView,
  StyleSheet,
  Alert,
  SafeAreaView,
} from "react-native";
import VectorIcon from "../../utils/VectorIcon";
import colors from "../../constants/colors";
import { responsiveFontSize } from "react-native-responsive-dimensions";
import { useNavigation } from '@react-navigation/native'
import { AsyncGet, AsyncRemove } from "../../utils/AsyncGetSet";
import Loader from "../../components/Loader";
import { post } from "../../utils/network/Network";
const Section = ({ title, children }:any) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <View style={styles.card}>{children}</View>
  </View>
);

const SettingItem = ({ icon, label, color = "#333", onPress, toggle, value, onToggle }:any) => (
  <TouchableOpacity
    style={styles.item}
    onPress={onPress}
    activeOpacity={0.7}
    disabled={!!toggle}
  >
    {icon}
    <Text style={[styles.label, { color }]}>{label}</Text>
    {toggle ? (
      <Switch
        style={{ marginLeft: "auto" }}
        value={value}
        onValueChange={onToggle}
      />
    ) : (
      <VectorIcon
            set="feather"
            name="chevron-right"
            size={responsiveFontSize(3.4)}
            color={colors.lightGray}
          />
    )}
  </TouchableOpacity>
);

const SettingsScreen = () => {
  const [userData,setUserData] = useState([]);
  useEffect(() => {
    let isMounted = true;
    const loadData = async () => {
      setLoading(true);
     const userName = await AsyncGet('userDetail', 'array');
     console.log(userName)
     setUserData(userName.user)
     setLoading(false);
    };
  
    loadData();
  
    return () => {
      isMounted = false; // prevents state update on unmounted component
    };
  }, []);
  const [userDetail]=useState(userData?.availability);
  const [isAvailable, setIsAvailable] = useState(userData?.availability==0?true:false);
  const navigation:any = useNavigation();
  const [loading,setLoading]=useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const AvailableOrNot=async()=>{
    try {
    setIsAvailable(!isAvailable)  
    setLoading(true);
    const result=await post('vendor/availability-on-of',{availability:isAvailable?1:0})
    console.log(result);
    setLoading(false);
    
    } catch (error) {
      setIsAvailable(!isAvailable)
      setLoading(false);
      console.log(error);
    }
  }
  const NotificationOrNot=async()=>{
    try {
    setNotificationsEnabled(!notificationsEnabled)  
    setLoading(true);
    const result=await post('vendor/notification-on-of',{notificationsEnabled:notificationsEnabled?1:0})
    console.log(result);
    setLoading(false);
    } catch (error) {
      setIsAvailable(!isAvailable)
      setLoading(false);
      console.log(error);
    }
  }

  const LogoutAccount=async()=>{
    await AsyncRemove('userDetail')
     navigation.reset({
       index:0,
       routes:[{name:'CheckCredentailsScreen'}],
      })
   }
  const AccountDelete=async()=>{
       try {
        
       } catch (error) {
        console.log(error);
       }
  } 
  return (
    <SafeAreaView style={{flex:1,paddingBottom:80,marginTop:10}}>
    <Loader visible={loading} />
    <ScrollView style={styles.container}>
      <Text style={styles.header}>⚙️ Settings</Text>

      {/* Account Section */}
      <Section title="Account">
        <SettingItem
          icon={
          <VectorIcon
          set="ionicon"
          name="person-circle-outline"
          size={responsiveFontSize(3.4)}
          color={colors.DodgerBlue}
        />
        }
          label="Profile"
          onPress={() => navigation.navigate("ProfileScreen")}
        />
        <SettingItem
          icon={
            <VectorIcon
            set="ionicon"
            name="key-outline"
            size={responsiveFontSize(3.4)}
            color={colors.DodgerBlue}
          />
  }
          label="Password Change"
          onPress={() => navigation.navigate("ChangePasswordScreen")}
        />
      </Section>

      {/* Preferences Section */}
      <Section title="Preferences">
        <SettingItem
          icon={
            <VectorIcon
            set="ionicon"
            name="notifications-outline"
            size={responsiveFontSize(3.4)}
            color={colors.yellow}
          />
          }
          label="Notifications"
          onPress={() => navigation.navigate("NotificationScreen")}
        />
        <SettingItem
          icon={
            <VectorIcon
            set="ionicon"
            name="time-outline"
            size={responsiveFontSize(3.4)}
            color={colors.yellow}
          />
          }
          label="Availability"
          toggle
          value={isAvailable}
          onToggle={AvailableOrNot}
        />
        <SettingItem
          icon={
            <VectorIcon
            set="material"
            name="tune"
            size={responsiveFontSize(3.4)}
            color={colors.golden}
          />
         }
          label="Notification Preferences"
          toggle
          value={notificationsEnabled}
          onToggle={NotificationOrNot}
        />
      </Section>

      {/* Reports & Helpdesk */}
      <Section title="Support & Reports">
        <SettingItem
          icon={
            <VectorIcon
            set="ionicon"
            name="bar-chart-outline"
            size={responsiveFontSize(3.4)}
            color={colors.success}
          />
          }
          label="Reports"
          onPress={() => navigation.navigate("ReportScreen")}
        />
        <SettingItem
          icon={
            <VectorIcon
            set="material"
            name="support-agent"
            size={responsiveFontSize(3.4)}
            color={colors.success}
          />
         }
          label="Helpdesk"
          onPress={() => navigation.navigate("HelpdeskScreen")}
        />
      </Section>

      {/* Danger Zone */}
      <Section title="Danger Zone">
        <SettingItem
          icon={
            <VectorIcon
            set="material"
            name="logout"
            size={responsiveFontSize(3.4)}
            color={colors.danger}
          />
          }
          label="Logout"
          color={colors.danger}
          onPress={() => LogoutAccount()}
        />
        <SettingItem
          icon={
          <VectorIcon
          set="AntDesign"
          name="delete"
          size={responsiveFontSize(3.4)}
          color={colors.danger}
        />
        }
          label="Delete Account"
          color="#e74c3c"
          onPress={() => AccountDelete()}
        />
      </Section>
    </ScrollView>
    </SafeAreaView>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6f9",
    paddingHorizontal: 15,
  },
  header: {
    fontSize: 26,
    fontWeight: "700",
    marginVertical: 20,
    color: "#222",
  },
  section: {
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#888",
    marginBottom: 8,
    marginLeft: 5,
    textTransform: "uppercase",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingHorizontal: 10,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 2,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    borderBottomWidth: 0.7,
    borderBottomColor: "#eee",
  },
  label: {
    fontSize: 16,
    marginLeft: 15,
    fontWeight: "500",
  },
});


