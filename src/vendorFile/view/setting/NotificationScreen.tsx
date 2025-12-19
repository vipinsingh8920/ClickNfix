import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";


import colors from "../../constants/colors";
import VectorIcon from "../../utils/VectorIcon";
import Header from "../../components/Header";
import { PaginatedList, PaginatedListRef } from "../../components/PaginatedList";
import COLORS from "../chat/component/Colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type NotificationType = "success" | "warning" | "error" | "info";

interface NotificationItem {
  id: string;
  partner_title: string;
  partner_description: string;
  time: string;
  type: NotificationType;
}

const NotificationScreen: React.FC = () => {
   const listRef = useRef<PaginatedListRef>(null);
const insets=useSafeAreaInsets();

  const getIcon = (type: NotificationType) => {
    switch (type) {
      case "success":
        return { name: "check-circle", color: colors.success };
      case "error":
        return { name: "alert-circle", color: colors.danger };
      case "warning":
        return { name: "alert", color: colors.orange };
      default:
        return { name: "information", color: colors.primary };
    }
  };

  const renderItem = ({ item }: { item: NotificationItem }) => {
    const icon = getIcon(item.type);

    return (
      <TouchableOpacity style={styles.card} activeOpacity={0.7}>
        <VectorIcon
          set="ionicon"
          name={'information-circle-outline'}
          size={28}
          color={icon.color}
          style={styles.icon}
        />
        <View style={styles.textContainer}>
          <Text style={styles.title}>{item.partner_title}</Text>
          <Text style={styles.message}>{item.partner_description}</Text>
          <Text style={styles.time}>{item.time}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={{flex:1,backgroundColor:COLORS.white,paddingBottom:insets.bottom+50,paddingTop:insets.top}}>
         <Header title="Notification" />   
        <View style={styles.container}>
     
      <PaginatedList<NotificationItem>
             ref={listRef}
             endpoint="notification/vendor-notification-list"
             renderItem={renderItem}
             keyExtractor={(item) => item.id}
           />

   </View>
    </SafeAreaView>
  );
};

export default NotificationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    padding: 16,
  },
  headerWrapper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  header: {
    fontSize: 22,
    fontWeight: "700",
    marginLeft: 10,
    color: colors.primary,
    flex: 1,
  },
  clearBtn: {
    padding: 6,
  },
  card: {
    flexDirection: "row",
    backgroundColor: colors.white,
    borderColor:colors.lightGray,
    borderWidth:1,
    borderRadius: 12,
    marginBottom:8,
    padding: 14,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
  },
  icon: {
    marginRight: 12,
    alignSelf: "center",
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.dark,
  },
  message: {
    fontSize: 14,
    color: colors.secondary,
    marginVertical: 4,
  },
  time: {
    fontSize: 12,
    color: COLORS.darkGray,
  },
  separator: {
    height: 12,
  },
  emptyWrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    marginTop: 10,
    fontSize: 16,
    color: colors.gray,
  },
});
