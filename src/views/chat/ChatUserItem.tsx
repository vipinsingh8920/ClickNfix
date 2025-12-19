import React, { memo, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { img_url } from '../../config/Constants';
import { UcWords } from '../../utils/UcWords';
import { responsiveFontSize } from 'react-native-responsive-dimensions';

const ChatUserItem = ({ userData }) => {
  const navigation = useNavigation();
  let user = userData.vendors;
  //const unread = userData?.unread_messagesuser?.length ?? 0;

  const unread =
    userData?.unread_messages_user?.filter(
      item => item.sender_id === userData.vendor_id && item.read_at === null,
    ).length ?? 0;


  const scaleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (unread > 0) {
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }).start();
    } else {
      scaleAnim.setValue(0);
    }
  }, [unread]);

  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('Emergency', { user_detail: user })}
      style={[styles.container, unread > 0 && styles.highlightContainer]}
    >
      {/* Avatar with green dot */}
      <View style={styles.avatarContainer}>
        <Image
          source={{
            uri: user?.profile_image
              ? `${img_url}${user?.profile_image}`
              : img_url + 'profile.jpeg',
          }}
          style={styles.avatar}
        />

        {unread > 0 && <View style={styles.greenDot} />}
      </View>

      {/* Name + Last Message */}
      <View style={styles.textContainer}>
        <View style={styles.topRow}>
          <Text style={[styles.name, unread > 0 && styles.nameHighlight]}>
            {UcWords(user?.enterprise_detail?.enterprise_name)}
          </Text>
        </View>

        <View style={styles.bottomRow}>
          <Text
            style={[styles.lastMessage, unread > 0 && styles.unseenText]}
            numberOfLines={1}
          >
            {UcWords(user?.name)}
          </Text>
        </View>
      </View>

      {/* UNREAD BADGE WITH ANIMATION */}
      {unread > 0 && (
        <Animated.View
          style={[styles.unreadBadge, { transform: [{ scale: scaleAnim }] }]}
        >
          <Text style={styles.unreadBadgeText}>{unread}</Text>
        </Animated.View>
      )}
    </TouchableOpacity>
  );
};

export default memo(ChatUserItem);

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

  // Highlight row when unread exists
  highlightContainer: {
    backgroundColor: '#e9f6ff',
  },

  avatarContainer: {
    position: 'relative',
    marginRight: 12,
  },

  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
  },

  greenDot: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#25D366',
    borderWidth: 2,
    borderColor: '#fff',
  },

  textContainer: {
    flex: 1,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  name: {
    fontSize: responsiveFontSize(2),
    color: '#111',
    fontWeight: '600',
  },

  nameHighlight: {
    color: '#07aee0ff',
    fontWeight: '700',
  },

  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },

  lastMessage: {
    fontSize: responsiveFontSize(1.6),
    color: '#666',
    flexShrink: 1,
  },

  unseenText: {
    color: '#000',
    fontWeight: '700',
  },

  // Modern unread badge
  unreadBadge: {
    backgroundColor: '#07aee0ff',
    minWidth: 28,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  unreadBadgeText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: responsiveFontSize(1.6),
  },
});
