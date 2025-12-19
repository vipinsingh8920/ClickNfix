import React, { useEffect, useState, useRef } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  SafeAreaView,
  ListRenderItem,
  Animated,
  ActivityIndicator,
} from 'react-native';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import colors from '../../constants/colors';
import { get } from '../../utils/network/Network';
import Loader from '../../components/Loader';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { img_url } from '../../../config/Constants';
import COLORS from '../../../components/Colors';

interface ChatUser {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount?: number;
  online?: boolean;
}

const OnlineDot = ({ visible }: { visible?: boolean }) => {
  if (!visible) return null;
  return <View style={styles.onlineDot} />;
};

const ChatListScreen: React.FC = () => {
  const navigation: any = useNavigation();
  const [userlist, setUserList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const scaleAnim = useRef(new Animated.Value(0)).current;
  const focused = useIsFocused();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    setPage(1);
    setHasMore(true);
    FetchUserList(1);
  }, [focused]);

  useEffect(() => {
    if (page > 1) {
      FetchUserList(page);
    }
  }, [page]);

  const loadMore = () => {
    if (!loadingMore && hasMore) {
      setPage(prev => prev + 1);
    }
  };

  const FetchUserList = async (pageNo = 1) => {
    if (!hasMore && pageNo !== 1) return;

    pageNo === 1 ? setLoading(true) : setLoadingMore(true);

    try {
      const response = await get(`accept-request-list?page=${pageNo}`);

      const newData = response?.data?.data?.data || [];

      setUserList(prev => (pageNo === 1 ? newData : [...prev, ...newData]));

      // If API returns empty array → no more pages
      if (newData.length === 0) {
        setHasMore(false);
      }
    } catch (err) {
      console.log('error in getting list...', err);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    FetchUserList();
  }, [page]);

  const renderItem: ListRenderItem<ChatUser> = ({ item }) => {
    
    let user = item?.user;
    const unreadCount =
      item?.unread_messages_vendor?.filter(
        (msg: any) => msg.user_id === item.user_id && msg.read_at === null,
      ).length ?? 0;

    return (
      <TouchableOpacity
        style={[styles.item, unreadCount > 0 && styles.highlightItem]}
        activeOpacity={0.85}
        onPress={() =>
          navigation.navigate('UserChatScreen', { user_detail: user })
        }
      >
        <View style={styles.avatarWrap}>
          <Image
            source={{
              uri: user?.profile_image
                ? `${img_url}/uploads/${user?.profile_image}`
                : 'https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png',
            }}
            style={styles.avatar}
          />

          {/* Unread Badge on Avatar (Top-Right) */}
          {unreadCount > 0 && (
            <View style={styles.avatarUnreadBadge}>
              <Text style={styles.avatarUnreadText}>{unreadCount}</Text>
            </View>
          )}
        </View>

        {/* Text area */}
        <View style={styles.textContainer}>
          <View style={styles.row}>
            <Text style={styles.name} numberOfLines={1}>
              {user.name || 'User'}
            </Text>
            <Text style={styles.time}>
              {user.lastMessageTime || '12:00 pm'}
            </Text>
          </View>

          <View style={styles.row}>
            <Text
              style={[
                styles.lastMessage,
                unreadCount ? styles.boldMessage : null,
              ]}
              numberOfLines={1}
            >
              {user.lastMessage || 'Hello user'}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.detailsIconBtn}
          onPress={() =>
            navigation.navigate('UserDetailScreenVendor', { user })
          }
        >
          <Ionicons name="eye" size={24} color={colors.white} />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        { paddingBottom: insets.bottom, paddingTop: insets.top },
      ]}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Chats</Text>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => console.log('Search')}
          >
            <Ionicons name="search" size={22} color="#111827" />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={userlist}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{
          paddingBottom: 20,
          flexGrow: 1,
          justifyContent: userlist?.length === 0 ? 'center' : 'flex-start',
        }}
        ListEmptyComponent={() => (
          <View style={{ alignItems: 'center', marginTop: 50 }}>
            <Text style={{ fontSize: 16, color: 'gray' }}>No User Found</Text>
          </View>
        )}
        onEndReached={loadMore}
        onEndReachedThreshold={0.4}
        ListFooterComponent={() => {
          return (
            <View style={{ flex: 1 }}>
              {loadingMore && (
                <ActivityIndicator size={'large'} color={COLORS.primaryLite} />
              )}
            </View>
          );
        }}
      />

      <Loader visible={loading} />
    </SafeAreaView>
  );
};

export default ChatListScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white, paddingBottom: 70 },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F4F7',
    backgroundColor: colors.white,
  },
  headerRight: { flexDirection: 'row', alignItems: 'center' },
  headerTitle: {
    flex: 1,
    textAlign: 'left',
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    paddingLeft: 6,
  },
  iconBtn: { marginLeft: 14, padding: 6 },

  // Item
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F6F7',
    backgroundColor: colors.white,
  },
  avatarWrap: { marginRight: 12 },
  avatar: { width: 56, height: 56, borderRadius: 28 },
  onlineDot: {
    position: 'absolute',
    right: 2,
    bottom: 2,
    width: 12,
    height: 12,
    backgroundColor: '#22C55E',
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.white,
  },
  textContainer: { flex: 1, justifyContent: 'center' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    flex: 1,
    paddingRight: 8,
  },
  time: { fontSize: 12, color: '#6B7280', marginLeft: 10 },
  lastMessage: { fontSize: 14, color: '#475569', marginTop: 4, flex: 1 },
  boldMessage: { fontWeight: '700', color: '#111827' },

  badge: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    minWidth: 22,
    height: 22,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
    marginLeft: 8,
  },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: '700' },

  detailsIconBtn: {
    marginLeft: 12,
    padding: 2,
    backgroundColor: colors.primary,
    borderRadius: 100,
  },
  highlightItem: {
    backgroundColor: '#e9f6ff',
  },

  avatarUnreadBadge: {
    position: 'absolute',
    right: -2,
    top: -2,
    backgroundColor: '#07aee0ff',
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
    borderWidth: 2,
    borderColor: '#fff',
  },

  avatarUnreadText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 12,
  },
});
