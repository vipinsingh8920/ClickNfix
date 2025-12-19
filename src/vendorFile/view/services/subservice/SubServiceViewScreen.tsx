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
import { useRoute } from '@react-navigation/native';
import colors from '../../../constants/colors';
import Header from '../../../components/Header';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const SubServiceViewScreen = () => {
  const route = useRoute();
  const { category }: any = route.params;
  const insets=useSafeAreaInsets();

  return (
    <SafeAreaView style={[styles.safeArea,{paddingBottom:insets.bottom+80,paddingTop:insets.top}]}>
     
      <Header title='View Service' />

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.card}>
          <Text style={styles.label}>Service Category</Text>
          <Text style={styles.value}>{category.category_name?.service_category}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Service Name</Text>
          <Text style={styles.value}>{category?.service_name}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Service Image</Text>
          <Image source={{ uri: category?.service_image }} style={styles.image} />
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Market Price</Text>
          <Text style={styles.value}>{category?.marked_price}</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.label}>Actual Price</Text>
          <Text style={styles.value}>{category?.actual_price}</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.label}>Service Duration (mins)</Text>
          <Text style={styles.value}>{category?.service_duration}</Text>
        </View>

        <View style={styles.cardRow}>
          
          <View style={styles.cardHalf}>
            <Text style={styles.label}>Status</Text>
            <Text
              style={[
                styles.value,
                {
                  color: category?.status === 'active' ? colors.success : colors.danger,
                  fontWeight: 'bold',
                },
              ]}
            >
              {category?.status.toUpperCase()}
            </Text>
          </View>
        </View>

        <View style={styles.cardRow}>
          <View style={styles.cardHalf}>
            <Text style={styles.label}>Created At</Text>
            <Text style={styles.value}>{category?.created_at}</Text>
          </View>
        </View>

        <View style={styles.cardRow}>
          <View style={styles.cardHalf}>
            <Text style={styles.label}>Includes</Text>
            {category.includes.map((item:any, index:number) => (
            <View key={index} style={styles.listRow}>
             <Text style={styles.answerText}>• {item}</Text>
            </View>
            ))}
          </View>
        </View>

        <View style={styles.cardRow}>
          <View style={styles.cardHalf}>
            <Text style={styles.label}>Excludes</Text>
            {category?.excludes.map((item:any, index:number) => (
            <View key={index} style={styles.listRow}>
             <Text style={styles.answerText}>• {item}</Text>
            </View>
            ))}
          </View>
        </View>

        <View style={styles.cardRow}>
          <View style={styles.cardHalf}>
            <Text style={styles.label}>Questions</Text>
            {category?.questions.map((item:any, index:number) => (
             <View key={index} style={styles.faqRow}>
             <View style={{ flex: 1 }}>
               <Text style={styles.questionText}>Q: {item.question}</Text>
               <Text style={styles.answerText}>A: {item.answer}</Text>
             </View>
           </View>
            ))}
           
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default SubServiceViewScreen;
const styles = StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.white,
      paddingBottom:80,
    },
    faqRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      paddingVertical: 8,
      borderBottomWidth: 1,
      borderBottomColor: '#eee',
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
    questionText: {
      fontWeight: 'bold',
      color:colors.dark,
      fontSize:responsiveFontSize(2)
    },
    answerText: {
      color: colors.darkGray,
      fontSize:responsiveFontSize(2)
    },
  listRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 2,
  },
  listItem: {
    flex: 1,
    paddingRight: 10,
  }
  });
  