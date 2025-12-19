import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import COLORS from '../../components/Colors';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import Loader from '../../components/Loader';
import { postData } from '../../components/axios';
import { UcWords } from '../../utils/UcWords';
import { img_url } from '../../config/Constants';

const QuotationItem = ({ userData }: any) => {
  //
  const [loading, setLoading] = useState(false);
  let item = userData;
 
  const navigation: any = useNavigation();
  const viewQuotation = async () => {
    try {
      setLoading(true);
      if (item.qu_seen == '0') {
        await postData('quotation-seen', { quotationId: item.id });
      }
      setLoading(false);
      navigation.navigate('UserDetailScreen', {
        user: item,
        hasPaid: item.type == 'new' ? false : true,
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <TouchableOpacity
      onPress={() => viewQuotation()}
      style={[styles.card, item.view_status == '0' && styles.unseenCard]}
    >
      <Image
        source={{
          uri: item?.vendor?.profile_image
            ? `${img_url}${item?.vendor?.profile_image}`
            : img_url + 'profile.jpeg',
        }}
        style={styles.avatar}
      />

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.name}>{UcWords(item?.vendor?.name)}</Text>
        <Text style={styles.company}>
          {UcWords(item?.vendor?.enterprise_detail?.enterprise_name)}
        </Text>
      </View>

      {/* Time */}
      <Text style={styles.time}>{item.time}</Text>

      {/* Accepted badge */}
      {item.status_type === 'accepted' && (
        <View style={styles.acceptBadge}>
          <Text style={styles.acceptText}>ACCEPTED</Text>
        </View>
      )}
      <Loader visible={loading} />
    </TouchableOpacity>
  );
};

export default QuotationItem;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    marginHorizontal: 15,
    marginVertical: 6,
    borderRadius: 15,
    padding: 12,
    shadowColor: COLORS.dark,
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    position: 'relative', // needed for absolute badge
    borderWidth: 1,
    borderColor: COLORS.gray,
  },
  seenCard: {
    borderColor: COLORS.dark, // dark border if seen
    borderWidth: 2,
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 27,
    marginRight: 12,
    borderColor: COLORS.dark, // dark border if seen
    borderWidth: 1,
  },
  info: {
    flex: 1,
  },
  icon: {
    marginRight: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
  },
  company: {
    fontSize: responsiveFontSize(1.7),
    fontWeight: '500',
    color: COLORS.darkGray,
    marginTop: 2,
  },
  time: {
    fontSize: responsiveFontSize(1.5),
    color: COLORS.darkGray,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 30,
    color: COLORS.darkGray,
    fontSize: 14,
  },
  acceptBadge: {
    position: 'absolute',
    top: 6,
    right: 12,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  acceptText: {
    color: COLORS.white,
    fontSize: responsiveFontSize(1.4),
    fontWeight: '600',
  },
  unseenCard: {
    backgroundColor: '#E9FFF2', // light green
    borderWidth: 1.5,
    shadowColor: COLORS.green,
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4, // Android
  },
});
