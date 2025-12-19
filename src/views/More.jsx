import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  Modal,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import Icon, { Icons } from '../components/Icons';
import * as colors from '../assets/css/Colors';
import { regular, bold, img_url } from '../config/Constants';
import {
  useNavigation,
  CommonActions,
  useIsFocused,
} from '@react-navigation/native';
import { connect, useDispatch, useSelector } from 'react-redux';
import Dialog from 'react-native-dialog';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from '../components/StatusBar';
import { login_image_1 } from '../config/Constants';
import {
  login_image_2,
  login_icon_1,
  login_icon_2,
  login_icon_3,
  login_icon_4,
} from '../config/Constants';
import COLORS from '../components/Colors';
import Loader from '../components/Loader';

const More = props => {
  const navigation = useNavigation();
  const [visible, setVisible] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [login, setLogin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [img, setimg] = useState('');

  const next = async name => {
    if (name == 'Address Book') {
      navigation.navigate('AddressList', { from: 'more' });
    } else if (name == 'FAQ Categories') {
      navigation.navigate('FaqCategories');
    } else if (name == 'Privacy Policies') {
      navigation.navigate('PrivacyPolicies');
    } else if (name == 'Profile') {
      navigation.navigate('Profile');
    } else if (name == 'Log out') {
      showDialog();
    }
  };

  const showDialog = () => {
    setVisible(true);
  };
  const focused = useIsFocused();
  const handleCancel = () => {
    setVisible(false);
  };

  const GetAsynData = async () => {
    try {
      const token = await AsyncStorage.getItem('auth_token');
      const profile_picture = await AsyncStorage.getItem('profile_picture');
      setimg(profile_picture);
      setLogin(token);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    GetAsynData();
  }, [focused]);

  const handleLogout = async () => {
    setVisible(false);
    navigate();
  };


  const navigate = async () => {
    await AsyncStorage.clear();
    global.online_status = 0;
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'WelcomeScreen' }],
      }),
    );
  };

  const DATA = [
    {
      id: 1,
      title: 'Profile',
      icon: 'person-outline',
    },
    {
      id: 2,
      title: 'Address Book',
      icon: 'location-outline',
    },
    {
      id: 3,
      title: 'FAQ Categories',
      icon: 'book-outline',
    },
    {
      id: 4,
      title: 'Privacy Policies',
      icon: 'finger-print-outline',
    },
    {
      id: 5,
      title: 'Log out',
      icon: 'log-out-outline',
    },
  ];

  const { width } = Dimensions.get('window');

  const slides = [
    {
      id: '1',
      imageUrl: login_icon_1,
      caption: 'Quick Booking',
      description:
        'Book car services instantly at your convenience through our easy-to-use platform',
    },
    {
      id: '2',
      imageUrl: login_icon_2,
      caption: 'Mobile Mechanics',
      description:
        'Get certified mechanics to come to your location and service your car',
    },
    {
      id: '2',
      imageUrl: login_icon_3,
      caption: 'Mobile Mechanics',
      description:
        'Get certified mechanics to come to your location and service your car',
    },
    {
      id: '2',
      imageUrl: login_icon_4,
      caption: 'Mobile Mechanics',
      description:
        'Get certified mechanics to come to your location and service your car',
    },
  ];

  const profile = () => {
    navigation.navigate('Profile');
  };

  const handlelogin = () => {
    navigation.navigate('CheckPhone');
  };

  const open = () => {
    setShowModal(false);
    setTimeout(() => {
      Alert.alert('Alert', 'Works fine');
    }, 510);
  };

  const renderCarouselItem = ({ item }) => {
    return (
      <Image
        source={item.imageUrl}
        style={{ width: '100%', height: '50%', backgroundColor: 'grey' }}
      />
    );
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      onPress={next.bind(this, item.title)}
      style={styles.renderConatiner}
    >
      <Dialog.Container
        contentStyle={{ backgroundColor: colors.theme_bg_three }}
        visible={visible}
      >
        <Dialog.Title
          style={{ fontFamily: bold, color: colors.theme_fg_two, fontSize: 18 }}
        >
          Confirm Logout
        </Dialog.Title>
        <Dialog.Description
          style={{
            fontFamily: regular,
            color: colors.theme_fg_two,
            fontSize: 16,
          }}
        >
          Do you want to logout?
        </Dialog.Description>
        <Dialog.Button
          style={{ color: colors.theme_fg_two, fontSize: 14 }}
          label="Yes"
          onPress={handleLogout}
        />
        <Dialog.Button
          style={{ color: colors.theme_fg_two, fontSize: 14 }}
          label="No"
          onPress={handleCancel}
        />
      </Dialog.Container>
      <View style={[styles.iconContainer, { marginRight: 10 }]}>
        <Icon
          type={Icons.Ionicons}
          name={item.icon}
          color={item.title === 'Log out' ? 'red' : COLORS.dark}
          style={styles.icon}
        />
      </View>
      <View style={styles.textContainer}>
        <Text
          style={
            item.title === 'Log out'
              ? { color: 'red', fontSize: 16 }
              : styles.listText
          }
        >
          {item.title}
        </Text>
      </View>
      <View style={styles.iconContainer}>
        <Icon
          type={Icons.Ionicons}
          name="chevron-forward-outline"
          color={item.title === 'Log out' ? 'red' : COLORS.dark}
          style={styles.icon}
        />
      </View>
    </TouchableOpacity>
  );


  return (
    <SafeAreaView style={styles.container}>
      <StatusBar />
      <Loader visible={loading} />
      {!login ? (
        <View style={styles.loginContainer}>
          <Image source={login_image_2} style={styles.loginImg} />
          <TouchableOpacity style={styles.Button} onPress={handlelogin}>
            <Text
              style={{
                fontSize: 18,
                fontWeight: 500,
                color: 'white',
                textAlign: 'center',
                fontFamily: bold,
              }}
            >
              Log in
            </Text>
            <Icon
              type={Icons.FontAwesome5}
              name="sign-in-alt"
              style={{ fontSize: 18, color: 'white' }}
            />
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{ padding: 10, gap: 20 }}
        >
          <View style={styles.profileContainer}>
            <View
              style={{
                width: '20%',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Image
                style={styles.profileImage}
              
                source={{
                  uri:
                    img != 'null'
                      ? `${img_url}uploads/${img}`
                      : `${img_url}profile.jpeg`,
                }}
              />
            </View>
            <View>
              <Text style={{ fontSize: 24, marginTop: 20, color: COLORS.dark }}>
                Hello,{' '}
                <Text
                  style={{ fontSize: 24, fontWeight: 'bold', color: 'black' }}
                >
                  {props.profile_name}
                </Text>
              </Text>
            </View>
          </View>
          <View style={styles.moreContainer}>
            <FlatList
              data={DATA}
              renderItem={renderItem}
              keyExtractor={item => item.id}
            />
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },

  loginImg: {
    width: '100%',
    height: '60%',
    resizeMode: 'contain',
  },

  Button: {
    backgroundColor: colors.theme_bg,
    padding: 15,
    borderRadius: 20,
    width: '80%',
    display: 'flex',
    elevation: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 70,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  profileContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 20,
    paddingBottom: 20,
  },

  loginContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 20,
  },
  LoginContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 20,
    paddingBottom: 20,
  },

  carouselContainer: {
    width: '100%',
    height: 450,
    backgroundColor: '#ddffe0',
    borderRadius: 10,
    marginBottom: 20,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 110,
  },

  iconContainer: {
    width: 30,
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
  },
  listText: {
    fontSize: 16,
    color: '#333',
  },
  listLogoutText: {
    fontSize: 16,
    color: 'red',
  },

  listDeleteText: {
    fontSize: 16,
    color: 'red',
  },

  icon: {
    fontSize: 20,
  },

  moreContainer: {
    backgroundColor: '#fff',
    elevation: 2,
    borderRadius: 10,
    marginVertical: 10,
    marginHorizontal: 5,
  },

  renderConatiner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    width: '100%',
  },
});
function mapStateToProps(state) {
  return {
    profile_picture: state.current_location.profile_picture,
    profile_name: state.current_location.profile_name,
  };
}

export default connect(mapStateToProps, null)(More);
