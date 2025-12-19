import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
const ChatUserItem = ({ user }:any) => {
    const navigation:any = useNavigation();
  return (
    <TouchableOpacity onPress={()=>navigation.navigate('Emergency', {user_detail: user})} style={styles.container}>
      <Image source={{ uri: user.avatar }} style={styles.avatar} />

      <View style={styles.textContainer}>
        <View style={styles.topRow}>
          <Text style={[styles.name, !user.seen && styles.unseenText]}>
            {user.name}
          </Text>
          <Text style={[styles.time, !user.seen && styles.unseenTime]}>
            {user.time}
          </Text>
        </View>

        <View style={styles.bottomRow}>
          <Text
            style={[
              styles.lastMessage,
              !user.seen && styles.unseenText
            ]}
            numberOfLines={1}
          >
            {user.lastMessage}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ChatUserItem;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
    borderBottomColor: '#eee',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  name: {
    fontSize: 16,
    color: '#222',
  },
  time: {
    fontSize: 12,
    color: '#999',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  lastMessage: {
    fontSize: 14,
    color: '#666',
    flexShrink: 1,
  },
  unseenText: {
    fontWeight: 'bold',
    color: '#000',
  },
  unseenTime: {
    color: '#25D366', // WhatsApp green
    fontWeight: 'bold',
  },
});
