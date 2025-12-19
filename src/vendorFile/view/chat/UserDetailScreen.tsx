import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
} from 'react-native';
import Header from '../../components/Header';
import colors from '../../constants/colors';
import { img_url } from '../../utils/network/Network';

interface UserDetailProps {
  route: any;
}

const UserDetailScreenVendor: React.FC<UserDetailProps> = ({ route }) => {
  const { user } = route.params;


  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
      <Header title="User Details" />

      <ScrollView
        style={styles.container}
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
      >
        {/* Profile Image */}
        <View style={styles.imageWrapper}>
          <Image
            source={{
              uri: user?.profile_image
                ? `${img_url}uploads/${user.profile_image}`
                : 'https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png',
            }}
            style={styles.profileImage}
          />
          <Text style={styles.name}>{user?.name || 'Unknown User'}</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>{user?.email || 'Not available'}</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>Phone</Text>
          <Text style={styles.value}>
            {user?.phone_number || 'Not available'}
          </Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>Bio</Text>
          <Text style={styles.value}>{user?.bio || 'hello user'}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default UserDetailScreenVendor;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  imageWrapper: {
    alignItems: 'center',
    marginBottom: 30,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: colors.primary,
  },
  name: {
    marginTop: 12,
    fontSize: 20,
    fontWeight: '700',
    color: colors.primary,
  },
  infoBox: {
    marginBottom: 18,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: '#F8F9FB',
  },
  label: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
});
