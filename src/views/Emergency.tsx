import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  SafeAreaView,
  Text,
} from 'react-native';
import {
  GiftedChat,
  Bubble,
  Actions,
  IMessage,
} from 'react-native-gifted-chat';
import Icon, { Icons } from '../components/Icons';
import COLORS from './chat/component/Colors';
import * as colors from '../assets/css/Colors';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import RBSheet from 'react-native-raw-bottom-sheet';
import renderInputToolbar from './chat/renderInputToolbar';
import renderCustomSend from './chat/renderCustomSend';
import renderComposer from './chat/renderComposer';
import { ChatIcon } from './chat/Icon';
import ImagePicker from 'react-native-image-crop-picker';
import renderMessage from './chat/renderMessage';
import { useNavigation } from '@react-navigation/native';
import CustomHeader from '../components/CustomHeader';
import SendMessage from './chat/SendMessage';
import axios from 'axios';
import {
  received_message,
  img_url,
} from '../config/Constants';
import { get, uploadImage } from '../components/axios';
import PlacesAutocompleteModal from '../components/map/mapScreen';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import Pusher from 'pusher-js/react-native';
import { AsyncGet } from '../components/AsyncGetSet';
import UploadHelper from '../vendorFile/view/chat/component/ImageUpload';
import { useDispatch, useSelector } from 'react-redux';
import { fetchChatCount } from '../config/msgCountThunk';

type LocationType = {
  latitude: string; // array of objects
  longitude: string;
  address: string;
};

export default function Emergency({ route }: any) {
  useEffect(() => {
    const pusher = new Pusher('f27a5de3fb43c894bf81', {
      cluster: 'ap2',
      forceTLS: true,
    });

    const channel = pusher.subscribe(`clickNfix${global.id}`);
    //console.log('customer side...',`clickNfix${global.id}`)
    channel.bind(`clickNfixEvent`, data => {
      setMessages(previousMessages =>
        GiftedChat.append(previousMessages, data?.message),
      );
      //updateCount(data?.message?._id);
      console.log('Event received:', data?.message);
    });

    return () => {
      channel.unbind_all();
      channel.unsubscribe();
      pusher.disconnect();
    };
  }, []);

  const updateCount = async (id: any) => {
    try {
      let res = await get(`message-count-remove/${id}`);
      console.log('ffff', res);
    } catch (err) {
      console.log('error', err);
    }
  };

  const { user_detail } = route.params;
  //console.log(user_detail);
  const navigation = useNavigation();
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [type, setType] = useState('');
  const refRBSheet: any = useRef<null>(null);
  const currentUserId = global.id; // your logged-in user ID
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

  // const [progress, setProgress] = useState<number>(0);
  // const [uploading, setUploading] = useState<boolean>(false);

  const { uploading, progress } = useSelector(state => state.image_upload);

  const dispatch = useDispatch();
  const tempUploadIdRef = useRef<string | null>(null); // store current temp id

  const fetchMessages = async (pageNum = 1) => {
    try {
      const response: any = await get(received_message, {
        sender_id: currentUserId,
        receiver_id: chatPartnerId,
        page: pageNum,
        per_page: 20,
      });

    dispatch(fetchChatCount({ userType: 'customer', userId: currentUserId }));

      if (pageNum === 1) {
        setMessages(response.data.data);
      } else {
        setMessages(prev => GiftedChat.prepend(prev, response.data.data));
      }
      setHasMore(response.data.next_page_url !== null);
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

  const CameraImage = async () => {
    setType('media');
    const token = await AsyncGet('auth_token', 'string');
    const image = await ImagePicker.openCamera({
      avoidEmptySpaceAroundImage: true,
      cropping: true,
    });

    refRBSheet.current.close();
    insertUploadTempMessage(image.path || image.uri);
    let path = await UploadHelper({
      image: image,
      dispatch: dispatch,
      token: token,
    });

    // When upload finished successfully, replace temp with final
    if (path && path.image_url) {
      setMessages(prev =>
        GiftedChat.append(
          prev.filter(m => m._id !== tempUploadIdRef.current),
          [
            {
              _id: `${Date.now()}${currentUserId}`,
              type: 'media',
              createdAt: new Date(),
              user: {
                _id: currentUserId,
                name: global.customer_name,
                avatar: global.profile_picture,
              },
              image_url: path.image_url,
              status: 'sent',
            },
          ],
        ),
      );
      tempUploadIdRef.current = null;

      let res = await SendMessage(
        '',
        path.image_url,
        'media',
        chatPartnerId,
        user_detail?.name,
        user_detail?.avatar,
        location.latitude,
        location.longitude,
        global?.id,
        chatPartnerId,
      );
      console.log('final response ...', res);
    } else {
      setMessages(prev =>
        prev.map(m =>
          m._id === tempUploadIdRef.current
            ? { ...m, status: 'error', progress: 0 }
            : m,
        ),
      );
      tempUploadIdRef.current = null;
      return;
    }
  };

  useEffect(() => {
    // if no current temp upload id, nothing to update
    if (!tempUploadIdRef.current) return;

    // update message with latest progress
    setMessages(prev =>
      prev.map(m =>
        m._id === tempUploadIdRef.current ? { ...m, progress: progress } : m,
      ),
    );
  }, [progress, uploading]);

  // helper to insert temp message
  const insertUploadTempMessage = (previewUri: string) => {
    const tempId = `temp-${Date.now()}-${currentUserId}`;
    tempUploadIdRef.current = tempId;

    const tempMessage: any = {
      _id: tempId,
      createdAt: new Date(),
      user: {
        _id: currentUserId,
        name: global.customer_name,
        avatar: global.profile_picture,
      },
      image: previewUri, // show preview immediately
      progress: 0,
      type: 'uploading',
    };

    setMessages(prev => GiftedChat.append(prev, [tempMessage]));
    return tempId;
  };

  const GalleryPicker = async () => {
    refRBSheet.current.close();
    setType('media');
    const token = await AsyncGet('auth_token', 'string');
    ImagePicker.openPicker({
      avoidEmptySpaceAroundImage: true,
      cropping: true,
    }).then(async image => {
      // insert temp message first
      insertUploadTempMessage(image.path || image.uri);

      let path = await UploadHelper({
        image: image,
        dispatch: dispatch,
        token: token,
      });

      // When upload finished successfully, replace temp with final
      if (path && path.image_url) {
        setMessages(prev =>
          GiftedChat.append(
            prev.filter(m => m._id !== tempUploadIdRef.current),
            [
              {
                _id: `${Date.now()}${currentUserId}`,
                type: 'media',
                createdAt: new Date(),
                user: {
                  _id: currentUserId,
                  name: global.customer_name,
                  avatar: global.profile_picture,
                },
                image_url: path.image_url,
                status: 'sent',
              },
            ],
          ),
        );
        tempUploadIdRef.current = null;

        let res = await SendMessage(
          '',
          path.image_url,
          'media',
          chatPartnerId,
          user_detail?.name,
          user_detail?.avatar,
          location.latitude,
          location.longitude,
          global?.id,
          chatPartnerId,
        );
        console.log('final response ...', res);
      } else {
        setMessages(prev =>
          prev.map(m =>
            m._id === tempUploadIdRef.current ? { ...m, status: 'error' } : m,
          ),
        );
      }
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
        name: global.customer_name,
        avatar: global.profile_picture,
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
      global.id,
      chatPartnerId,
      location.address,
    );
  }, []);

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
        {uploading && (
          <AnimatedCircularProgress
            size={120}
            width={10}
            fill={progress}
            tintColor={COLORS.green}
            backgroundColor={COLORS.grey}
            rotation={0}
            lineCap="round"
          >
            {() => <Text style={styles.progressText}>{progress}%</Text>}
          </AnimatedCircularProgress>
        )}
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
                <Icon
                  type={Icons.Feather}
                  name="camera"
                  style={{
                    fontSize: responsiveFontSize(3.4),
                    color: colors.theme_fg,
                  }}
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
                <Icon
                  type={Icons.Ionicons}
                  name="image-outline"
                  style={{
                    fontSize: responsiveFontSize(3.4),
                    color: colors.theme_fg,
                  }}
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
                <Icon
                  type={Icons.SimpleLineIcons}
                  name="location-pin"
                  style={{
                    fontSize: responsiveFontSize(3.4),
                    color: colors.theme_fg,
                  }}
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
      <CustomHeader
        title="Emergency chat"
        onBackPress={() => navigation.goBack()}
      />
      <GiftedChat
        infiniteScroll={true}
        messages={messages}
        loadEarlier={hasMore}
        onLoadEarlier={loadEarlier}
        isLoadingEarlier={isLoadingEarlier}
        onSend={messages => onSend(messages)}
        user={{
          _id: global.id,
          name: global.customer_name,
          avatar:
            global.profile_picture != 'null'
              ? global.profile_picture
              : img_url + 'profile.jpeg',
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
                  style={{ minHeight: 50, marginTop: -5 }}
                  onPress={() => refRBSheet.current.open()}
                >
                  <Icon
                    type={Icons.MaterialIcons}
                    name="attach-file"
                    style={{
                      fontSize: responsiveFontSize(3.4),
                      color: colors.theme_fg,
                    }}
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
  progressContainer: {
    marginTop: 30,
    width: '80%',
    alignItems: 'center',
  },
  progressBarBackground: {
    height: 10,
    width: '100%',
    backgroundColor: '#ddd',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#007BFF',
    borderRadius: 10,
  },
  progressText: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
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
