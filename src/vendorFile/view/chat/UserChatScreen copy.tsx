import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  SafeAreaView,
  Text,
} from 'react-native';
import colors from '../../constants/colors';
import {
  GiftedChat,
  Bubble,
  Actions,
  IMessage,
} from 'react-native-gifted-chat';
//import COLORS from './chat/component/Colors';

import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import RBSheet from 'react-native-raw-bottom-sheet';
import renderInputToolbar from './renderInputToolbar';
import renderCustomSend from './renderCustomSend';
import renderComposer from './renderComposer';
import { ChatIcon } from './Icon';
import ImagePicker from 'react-native-image-crop-picker';
import renderMessage from './renderMessage';
import { useNavigation } from '@react-navigation/native';
import SendMessage from './SendMessage';

//import { get, uploadImage } from '../components/axios';
import Pusher from 'pusher-js/react-native';
import PlacesAutocompleteModal from '../../components/map/mapScreen';
import { GET_BASE_URL, img_url, uploadImage } from '../../utils/network/Network';
import { AsyncGet } from '../../utils/AsyncGetSet';
import axios from 'axios';
import Header from '../../components/Header';
import VectorIcon from '../../utils/VectorIcon';
import COLORS from './component/Colors';


type LocationType = {
  latitude: string; // array of objects
  longitude: string;
  address: string;
};

export default function UserChatScreen({ route }: any) {

  const [myDetail, setMydeatil] = useState([]);

  const myDetailData=async()=>{
    const detail=await AsyncGet('userDetail', 'array');
    setMydeatil(detail.user);
  }

useEffect(()=>{ 
  myDetailData()
},[])

  useEffect(() => {
    const pusher = new Pusher('f27a5de3fb43c894bf81', {
      cluster: 'ap2',
      forceTLS: true,
    });

    const channel = pusher.subscribe(`clickNfix${myDetail.id}`);

    channel.bind(`clickNfixEvent`, (data) => {
      setMessages((previousMessages) =>
        GiftedChat.append(previousMessages, data?.message)
      );     
      console.log('Event received:', data?.message);
      // Update your state here
    });

    return () => {
      channel.unbind_all();
      channel.unsubscribe();
      pusher.disconnect();
    };
  }, []);
    
  const { user_detail } = route.params;
  //console.log(user_detail);
  const navigation = useNavigation();
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [type, setType] = useState('');
  const refRBSheet: any = useRef<null>(null);
  const currentUserId = myDetail.id; // your logged-in user ID
  const chatPartnerId = user_detail.id; // receiver's user ID
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingEarlier, setIsLoadingEarlier] = useState(false);
  const [mapVisible, setMapVisible] = useState(false);
  const [location, setLocation] = useState<LocationType>({
    latitude: '',
    longitude: '',
    address: '',
  }); 
  const sendImageWithProgress = async (message: any) => {  
    refRBSheet.current.close();
    const tempId = `${Date.now()}${currentUserId}`;
    let progress = 0;

    const tempMessage: any = {
      _id: tempId,
      createdAt: new Date(),
      user: {
        _id: currentUserId,
        name: myDetail.name,
        avatar: myDetail.profile_picture,
      },
      progress,
      status: 'uploading',
    };
    console.log(tempMessage);
    setMessages(prev => GiftedChat.append(prev, [tempMessage]));

    try {
      const uploadedImageUrl = await uploadImage(
        message,
        (prog: any) => {
          setMessages((prev: any) =>
            prev.map((msg: any) =>
              msg._id === tempId ? { ...msg, progress: prog } : msg,
            ),
          );
        },
        "upload-image",
      );

      const finalMessage: any = {
        _id: `${Date.now()}${currentUserId}`,
        type: 'media',
        createdAt: new Date(),
        user: {
          _id: currentUserId,
          name: myDetail.name,
          avatar: myDetail.profile_picture,
        },
        image: uploadedImageUrl,
        status: 'sent',
      };

      setMessages(prev =>
        GiftedChat.append(
          prev.filter(m => m._id !== tempId),
          [finalMessage],
        ),
      );
    } catch (err) {
      console.log('Upload error:', err);
      // Optional: show failed state or retry
    }
  };

  const fetchMessages = async (pageNum = 1) => {
    try {
      const token=await AsyncGet('userDetail', 'array');
      const response = await axios.get(`${GET_BASE_URL}received-messages`, {
        params: {
          sender_id: currentUserId,
          receiver_id: chatPartnerId,
          page: pageNum,
          per_page: 20,
        },
        headers: {
          Authorization: `Bearer ${token?.token}`,
          'Content-Type': 'application/json',
        },
      });
      if (pageNum === 1) {
        setMessages(response?.data?.data);
      } else {
        setMessages(prev => GiftedChat.prepend(prev, response?.data?.data));
      }
      setHasMore(response?.data?.next_page_url !== null);
    } catch (error) {
      console.error('Fetch error:', error);
    }
  };

  const loadEarlier = async () => {
    if (!hasMore || isLoadingEarlier) return;

    setIsLoadingEarlier(true);
    const nextPage = page + 1;
    await fetchMessages(nextPage);
    setPage(nextPage);
    setIsLoadingEarlier(false);
  };

  const CameraImage = () => {
    ImagePicker.openCamera({
      avoidEmptySpaceAroundImage: true,
      cropping: true,
    }).then(image => {
      sendImageWithProgress(image.path);
    });
  };

  const GalleryPicker = () => {
    setType('media');
    ImagePicker.openPicker({
      avoidEmptySpaceAroundImage: true,
      cropping: true,
    }).then(async image => {
      sendImageWithProgress(image.path);
    });
  };

  const handleLocationConfirm = (locationDetails: any) => {
    const loc = {
      latitude: locationDetails.latitude,
      longitude: locationDetails.longitude,
      address: locationDetails.address,
    };
    setLocation(loc);
    sendLocation(loc);
  };

  const sendLocation = useCallback(async (location: any) => {

    refRBSheet.current.close();

    const tempId = `${Date.now()}${currentUserId}`;
    const finalMessage: any = {
      _id: `${Date.now()}${currentUserId}`,
      type: 'location',
      createdAt: new Date(),
      user: {
        _id: currentUserId,
        name: myDetail.name,
        avatar: myDetail.profile_picture,
      },
      location: location,
      status: 'sent',
    };

    setMessages(prev =>
      GiftedChat.append(
        prev.filter(m => m._id !== tempId),
        [finalMessage],
      ),
    );
    await SendMessage(
      '',
      '',
      'location',
      chatPartnerId,
      user_detail?.name,
      user_detail?.avatar,
      location.latitude,
      location.longitude,
      location.address,
      myDetail.id,
      chatPartnerId,
    );
  }, []);;

  const locationOpen = () => {
    refRBSheet.current.close();
    setMapVisible(true);
    // sendLocation(location);
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const onSend = useCallback(async (messages = []) => {
    setMessages(previousMessages =>
      GiftedChat.append(previousMessages, messages),
    );
    await SendMessage(
      messages?.[0]?.text || '',
      '',
      type,
      chatPartnerId,
      user_detail?.name,
      user_detail?.avatar,
      '',
      '',
      '',
      messages?.[0]?.user._id,
      chatPartnerId,
    );
  }, []);

  const onSendEmptyMessage = useCallback(async () => {
   // showError('hello');
  }, []);

  const renderSend = (props: any) =>
    renderCustomSend(props, onSendEmptyMessage);

  const handleAccept = (id: number) => {
    console.log('handleAccept1');
  };
  const handleDeny = (id: number) => {
    console.log('handleDeny');
  };
  const renderMessageBubble = (props: any) =>
    renderMessage(props, handleAccept, handleDeny, 1);

  function UserPrefence() {
    return (
      <View style={{ width: '100%', padding: 20 }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-around',
            width: '100%',
          }}
        >
          <TouchableOpacity
            style={styles.pickerIcon}
            onPress={() => CameraImage()}
          >
           
             <ChatIcon
              icon={
                <VectorIcon
                  set="feather"
                  name="camera"
                  size={responsiveFontSize(3.4)}
                  color={COLORS.primary}
                />
              }
            />
            <Text style={styles.pickerIconText}>Camera</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.pickerIcon}
            onPress={() => GalleryPicker()}
          >
             <ChatIcon
              icon={
                <VectorIcon
                  set="ionicon"
                  name="image-outline"
                  size={responsiveFontSize(3.4)}
                  color={COLORS.primary}
                />
              }
            />
            <Text style={styles.pickerIconText}>Gallery</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.pickerIcon}
            onPress={() => locationOpen()}
          >
            <ChatIcon
              icon={
                <VectorIcon
                  set="ionicon"
                  name="location-outline"
                  size={responsiveFontSize(3.4)}
                  color={COLORS.primary}
                />
              }
            />
            <Text style={styles.pickerIconText}>Location</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <Header title={user_detail?.name} />
      <GiftedChat
        infiniteScroll={true}
        messages={messages}
        loadEarlier={hasMore}
        onLoadEarlier={loadEarlier}
        isLoadingEarlier={isLoadingEarlier}
        onSend={messages => onSend(messages)}
        user={{
          _id: myDetail.id,
          name: myDetail.name,
          avatar:myDetail.profile_picture!='null'?myDetail.profile_picture: img_url+'profile.jpeg',
        }}
        renderMessage={renderMessageBubble}
        minComposerHeight={40}
        maxComposerHeight={150}
        renderActions={props => {
          return (
            <Actions
              {...props}
              icon={() => (
                <TouchableOpacity
                  style={{ minHeight: 50 }}
                  onPress={() => refRBSheet.current.open()}
                >
                  <VectorIcon
                    set="material"
                    name="attach-file"
                    size={responsiveFontSize(3.4)}
                    color={colors.primary}
                  />
                </TouchableOpacity>
              )}
            />
          );
        }}
        renderComposer={renderComposer}
        showAvatarForEveryMessage={true}
        renderUsernameOnMessage={true}
        renderBubble={renderCustomBubble}
        renderInputToolbar={renderInputToolbar}
        renderSend={renderSend}
        placeholder="Type something nice..."
        scrollToBottom
        alwaysShowSend
      />
      <RBSheet
        height={responsiveHeight(20)}
        closeOnPressMask={true}
        ref={refRBSheet}
        draggable={true}
        dragOnContent={true}
        closeOnPressBack={true}
        customStyles={{
          wrapper: {
            backgroundColor: COLORS.transprant,
          },
          draggableIcon: {
            backgroundColor: colors.theme_fg,
          },
          container: {
            backgroundColor: COLORS.light,
            borderTopLeftRadius: responsiveWidth(2),
            borderTopRightRadius: responsiveWidth(2),
            borderColor: colors.theme_fg,
            borderWidth: responsiveWidth(0.3),
          },
        }}
      >
        <UserPrefence />
      </RBSheet>

      <PlacesAutocompleteModal
        visible={mapVisible}
        onClose={() => setMapVisible(false)}
        onLocationConfirm={handleLocationConfirm}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  inputToolbar: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e2e2e2',
    padding: 8,
  },
  sendButton: {
    marginRight: 10,
    marginBottom: 5,
  },
  bottomSliderFont: {
    marginLeft: 15,
    color: COLORS.black,
    fontSize: 16,
    fontWeight: '800',
  },
  pickerIcon: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pickerIconText: {
    marginTop: 7,
    color: COLORS.black,
    fontSize: responsiveFontSize(1.8),
    fontWeight: '500',
  },
});

const renderCustomBubble = (props: any) => (
  <Bubble
    {...props}
    textStyle={{
      right: {
        color: '#fff',
      },
      left: {
        color: '#000',
      },
    }}
  />
);


