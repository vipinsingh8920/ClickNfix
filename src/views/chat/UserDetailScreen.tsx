import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Modal,
  Alert,
  Linking,
} from 'react-native';
import { WebView } from 'react-native-webview';
import CustomHeader from '../../components/CustomHeader';
import COLORS from '../../components/Colors';
import { useNavigation } from '@react-navigation/native';
import { ucfirst, UcWords } from '../../utils/UcWords';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import VectorIcon from '../../utils/VectorIcon';
import { base_url, img_url } from '../../config/Constants';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { get } from '../../vendorFile/utils/network/Network';
import { fetchRequestCount } from '../../config/countThunk';
import { useDispatch } from 'react-redux';

interface UserDetailProps {
  route: any;
}

const UserDetailScreen: React.FC<UserDetailProps> = ({ route }) => {
  const { user, hasPaid } = route.params;
  const navigation: any = useNavigation();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const PAYMENT_URL = `${base_url}payment/${user.id}?type=quotation`;

  const insets = useSafeAreaInsets();

  const AcceptQuoation = () => {
    Alert.alert(
      'Confirm Acceptance',
      'Accepting this quotation is final—you cannot cancel or choose another.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Accept',
          onPress: () => {
            setShowPaymentModal(true);
          },
        },
      ],
      { cancelable: false },
    );
  };
  const handleWebViewNavigationStateChange = (navState: any) => {
    if (navState.url.includes('success')) {
      setShowPaymentModal(false);
      navigation.setParams({ hasPaid: true });
      navigation.navigate('Home', { screen: 'Chat' });
    }
    if (navState.url.includes('failed')) {
      setShowPaymentModal(false);
      Alert.alert('Payment failed, please try again.');
    }
  };

  const dispatch = useDispatch();
  const ViewReq = async () => {
    try {
      await get(`customer/qutation-update-view-status/${user?.id}`);
      dispatch(fetchRequestCount({ userType: 'customer', userId: user?.id }));
    } catch (err) {
      console.log('err', err);
    }
  };

  useEffect(() => {
    ViewReq();
  }, []);

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: COLORS.white,
        marginBottom: insets.bottom,
        paddingTop: insets.top,
      }}
    >
      <CustomHeader
        title="User Details"
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
      >
        <View style={styles.imageWrapper}>
          <Image
            source={{
              uri: user?.vendor?.profile_image
                ? `${img_url}/uploads/${user?.vendor?.profile_image}`
                : img_url + 'profile.jpeg',
            }}
            style={styles.profileImage}
          />
          <Text style={[styles.name, { marginTop: 7 }]}>
            {UcWords(user?.vendor?.enterprise_detail?.enterprise_name)}
          </Text>
          <Text
            style={[
              styles.name,
              { fontSize: responsiveFontSize(2), color: COLORS.gray },
            ]}
          >
            {UcWords(user?.vendor?.name)}
          </Text>
        </View>
        <View style={styles.infoBox}>
          <Text style={styles.label}>Title </Text>

          <Text style={styles.value}>
            {ucfirst(user?.emergencychart?.title)}
          </Text>
        </View>
        <View style={styles.infoBox}>
          <Text style={styles.label}>Detail </Text>

          <Text style={styles.value}>
            {ucfirst(user?.emergencychart?.message)}
          </Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>
            Price{` `}
            <VectorIcon
              set={'FontAwesome'}
              name={'euro'}
              size={responsiveFontSize(1.7)}
              color={COLORS.darkGray}
              style={styles.icon}
            />
          </Text>

          <Text style={styles.value}>
            <VectorIcon
              set={'FontAwesome'}
              name={'euro'}
              size={responsiveFontSize(2)}
              color={COLORS.dark}
            />
            {` `}
            {user?.amount}
          </Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>
            Time
            {` `}{' '}
            <VectorIcon
              set={'ionicon'}
              name={'time'}
              size={responsiveFontSize(1.7)}
              color={COLORS.darkGray}
              style={styles.icon}
            />
          </Text>

          <Text style={styles.value}>
            {user?.eta_minutes}
            {` `}min.
          </Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>Message</Text>
          <Text style={styles.value}>{user?.message}</Text>
        </View>
        <View style={styles.infoBox}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>
            {user?.vendor?.email ?? 'Not available'}
          </Text>
        </View>

        <View style={styles.infoBox}>
          <View style={styles.rowBetween}>
            <Text style={styles.label}>Phone</Text>

            {user?.vendor?.phone_number && (
              <TouchableOpacity
                onPress={() =>
                  Linking.openURL(`tel:${user.vendor.phone_number}`)
                }
                style={styles.callIconBtn}
              >
                <VectorIcon
                  set="FontAwesome"
                  name="phone"
                  size={responsiveFontSize(2)}
                  color={COLORS.white}
                />
              </TouchableOpacity>
            )}
          </View>

          <Text style={styles.value}>
            {user?.vendor?.phone_number ?? 'Not available'}
          </Text>
        </View>

        {!hasPaid && (
          <TouchableOpacity
            style={styles.payButton}
            onPress={() => AcceptQuoation()}
          >
            <Text style={styles.payButtonText}>💳 Pay Now</Text>
          </TouchableOpacity>
        )}
      </ScrollView>

      <Modal visible={showPaymentModal} animationType="slide">
        <SafeAreaView style={{ flex: 1 }}>
          <CustomHeader
            title="Complete Payment"
            onBackPress={() => setShowPaymentModal(false)}
          />
          <WebView
            source={{ uri: PAYMENT_URL }}
            onNavigationStateChange={handleWebViewNavigationStateChange}
            startInLoadingState
          />
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
};

export default UserDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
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
    borderColor: COLORS.gray,
  },
  name: {
    fontSize: responsiveFontSize(2.5),
    fontWeight: '500',
    color: COLORS.dark,
  },
  infoBox: {
    marginBottom: 18,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: '#F8F9FB',
  },
  label: {
    fontSize: responsiveFontSize(2),
    color: '#6B7280',
    marginBottom: 4,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  callIconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  value: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  payButton: {
    marginTop: 30,
    paddingVertical: 14,
    borderRadius: 8,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
  },
  payButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
  },
  icon: {},
});
