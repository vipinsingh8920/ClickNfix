import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Image,
} from 'react-native';
import Icon, { Icons } from '../components/Icons';
import * as colors from '../assets/css/Colors';
import {
  regular,
  customer_get_faq,
  api_url,
  img_url,
} from '../config/Constants';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import ContentLoader from 'react-native-easy-content-loader';
import { StatusBar } from '../components/StatusBar';
import CustomHeader from '../components/CustomHeader';
import { showError } from '../utils/Message';

const FaqCategories = () => {
  const navigation = useNavigation();
  const [faq_category_list, setFaqCategoryList] = useState([]);
  const [loading, setLoading] = useState(false);

  const faq_question = data => {
    navigation.navigate('Faq', { data: data });
  };

  useEffect(() => {
    get_faq_category();
  }, []);

  const get_faq_category = async () => {
    setLoading(true);
    axios({
      method: 'post',
      url: api_url + customer_get_faq,
      data: { user_type: 1 },
    })
      .then(async response => {
        setLoading(false);
        setFaqCategoryList(response.data.result || []);
      })
      .catch(error => {
        setLoading(false);
        showError('Sorry something went wrong');
      });
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => faq_question(item)}>
      <View style={styles.listItem}>
        <View style={styles.iconWrapper}>
          <Image style={styles.icon} source={{ uri: img_url + item.icon }} />
        </View>
        <View style={styles.textWrapper}>
          <Text style={styles.title}>{item.category_name}</Text>
          <Text style={styles.description}>{item.description}</Text>
        </View>
        <View style={styles.chevronWrapper}>
          <Icon
            type={Icons.Ionicons}
            name="chevron-forward-outline"
            color={colors.regular_grey}
            style={{ fontSize: 15 }}
          />
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar />
      <CustomHeader title="FAQ" onBackPress={() => navigation.goBack()} />

      <ScrollView style={{ padding: 0 }} showsVerticalScrollIndicator={false}>
        <ContentLoader
          pRows={1}
          pHeight={[10, 30, 20]}
          pWidth={['80%', 70, 100]}
          listSize={5}
          loading={loading}
        >
          {faq_category_list.length > 0 ? (
            <FlatList
              data={faq_category_list}
              renderItem={renderItem}
              keyExtractor={item => item.id.toString()}
            />
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>✨ Coming Soon ✨</Text>
            </View>
          )}
        </ContentLoader>
      </ScrollView>
    </SafeAreaView>
  );
};

export default FaqCategories;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.theme_bg_three,
  },
  listItem: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: colors.light_grey,
    paddingBottom: 15,
    paddingTop: 10,
  },
  iconWrapper: {
    width: '15%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: { width: 30, height: 30, resizeMode: 'contain' },
  textWrapper: {
    width: '80%',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  title: {
    fontFamily: regular,
    fontSize: 16,
    color: colors.theme_fg_two,
  },
  description: {
    fontFamily: regular,
    fontSize: 10,
    color: colors.grey,
  },
  chevronWrapper: {
    width: '5%',
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 300,
  },
  emptyText: {
    fontSize: 18,
    color: colors.grey,
    fontFamily: regular,
    textAlign: 'center',
  },
});
