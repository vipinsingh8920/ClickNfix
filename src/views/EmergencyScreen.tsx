import React, { useRef } from "react";
import { FlatList, Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import CustomHeader from "../components/CustomHeader";
import COLORS from "../components/Colors";
import { useNavigation } from "@react-navigation/native";
import { PaginatedList,PaginatedListRef } from "../components/PaginatedList";
import { ucfirst } from "../utils/UcWords";
import { responsiveFontSize } from "react-native-responsive-dimensions";
import ButtonHeader from "../components/ButtonHeader";
// Sample Data
type Service = {
  id: string;
  service_category: string;
  category_icon: string;
  status: string;
  created_at: string;
  is_upcoming:any,
};

const ServiceList = () => {
  const listRef = useRef<PaginatedListRef>(null);
  const navigation:any = useNavigation();
  const renderItem = ({ item }:any) => (
    <TouchableOpacity onPress={()=>navigation.navigate('EmergencyDetail',{request:item})} style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.textContainer}>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.title}>{ucfirst(item.title)}</Text>
        <Text style={styles.time}>{item.timeAgo}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={{flex:1,backgroundColor:COLORS.white}}>
      <View style={{margin:20}} />
  <ButtonHeader
     title="Emergency Request"
     onBackPress={() => navigation.goBack()}
     onButtonPress={()=>navigation.navigate('EmergencyRequest')}
     btntxt="Request"
     />
     <View style={styles.container}>
       <PaginatedList<Service>
              ref={listRef}
              endpoint={`get-emergency-message/${global.id}`}
              renderItem={renderItem}
              keyExtractor={(item) => item.id}
          />
       <View style={{paddingBottom:60}} />

    </View>
    </SafeAreaView>
  );
};

export default ServiceList;

// -------------------- STYLES --------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f8f9fa",
  },
  card: {
    flexDirection: "row",
    backgroundColor: COLORS.white,
    borderWidth:1,
    borderColor:COLORS.gray,
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
    alignItems: "center",
    shadowColor: COLORS.dark,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 2,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  category: {
    fontSize: 13,
    color: "#6c757d",
    fontWeight: "500",
    marginBottom: 2,
  },
  title: {
    fontSize: responsiveFontSize(2.5),
    color: COLORS.gray,
    fontWeight: "600",
    marginBottom: 4,
  },
  time: {
    fontSize: 12,
    color: COLORS.gray,
  },
  serviceAddButton: {
    backgroundColor: COLORS.primary,
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  serviceAddText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '600',
  },
});

