import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import colors from '../../constants/colors';
import Header from '../../components/Header';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ServiceViewScreen = () => {
  const route = useRoute();
  const { category }: any = route.params;
  const navigation = useNavigation();
  const insets=useSafeAreaInsets();

  return (
    <SafeAreaView style={[styles.safeArea,{marginBottom:insets.bottom,paddingTop:insets.top}]}>
      <Header title='View Service category' />

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.card}>
          <Text style={styles.label}>Service Type</Text>
          <Text style={styles.value}>{category.service_type.service_type}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Service Category</Text>
          <Text style={styles.value}>{category.service_category}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Category Icon</Text>
          <Image source={{ uri: category.category_icon }} style={styles.image} />
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Banner Image</Text>
          <Image source={{ uri: category.banner_image }} style={styles.image} />
        </View>

        <View style={styles.cardRow}>
          <View style={styles.cardHalf}>
            <Text style={styles.label}>Upcoming</Text>
            <Text style={styles.value}>{category.is_upcoming ? 'Yes' : 'No'}</Text>
          </View>
          <View style={styles.cardHalf}>
            <Text style={styles.label}>Status</Text>
            <Text
              style={[
                styles.value,
                {
                  color: category.status === 'active' ? colors.success : colors.danger,
                  fontWeight: 'bold',
                },
              ]}
            >
              {category.status.toUpperCase()}
            </Text>
          </View>
        </View>

        <View style={styles.cardRow}>
          <View style={styles.cardHalf}>
            <Text style={styles.label}>Created At</Text>
            <Text style={styles.value}>{category.created_at}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ServiceViewScreen;
const styles = StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.white,
      paddingBottom:80,
    },
    header: {
      paddingHorizontal: 20,
      paddingVertical: 18,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: colors.white,
      borderBottomWidth: 1,
      borderBottomColor: colors.lightGray,
      elevation: 2,
    },
    headerTitle: {
      fontSize: 20,
      fontWeight: '700',
      color: colors.primary,
    },
    closeButton: {
      padding: 6,
      borderRadius: 20,
      backgroundColor: colors.lightGray,
    },
    scrollContainer: {
      padding: 20,
      backgroundColor: colors.white,
    },
    card: {
      backgroundColor: colors.white,
      borderRadius: 12,
      padding: 16,
      marginBottom: 16,
      shadowColor: colors.dark,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.08,
      shadowRadius: 4,
      elevation: 2,
    },
    cardRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: 12,
      marginBottom: 16,
    },
    cardHalf: {
      flex: 1,
      backgroundColor: colors.white,
      borderRadius: 12,
      padding: 16,
      shadowColor: colors.dark,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.08,
      shadowRadius: 4,
      elevation: 2,
    },
    label: {
      fontSize: responsiveFontSize(2.1),
      fontWeight: '600',
      color: colors.secondary,
      marginBottom: 6,
    },
    value: {
      fontSize: 15,
      fontWeight: '500',
      color: colors.dark,
    },
    image: {
      width: '100%',
      height: 160,
      borderRadius: 10,
      marginTop: 10,
      borderWidth: 1,
      borderColor: colors.lightGray,
    },
  });
  