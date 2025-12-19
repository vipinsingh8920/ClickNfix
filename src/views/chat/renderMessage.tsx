import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  Linking,
  Platform,
} from 'react-native';
import React, { useState } from 'react';
import { Avatar } from 'react-native-gifted-chat';
import ParsedText from 'react-native-parsed-text';
import COLORS from './component/Colors';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import moment from 'moment';
import * as colors from '../../assets/css/Colors';
import MapView, { Marker } from 'react-native-maps';
import ImageBubble from './ImageBubble';
import { Image } from 'react-native-animatable';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');
const renderMessage = (
  props: any,
  handleAccept: any,
  handleDeny: any,
  isSender: number,
) => {
  const isRead = true;
  const [buttonEvent, setButtonEvent] = useState('');
  const requestAccept = async () => {
    //  await handleAccept(props.currentMessage._id)
    setButtonEvent('accept');
  };
  const requestDeny = async () => {
    // await handleDeny(props.currentMessage._id)
    setButtonEvent('deny');
  };

    const handlePress = (lat: string, longi: string, address: string) => {
      const latitude = lat;
      const longitude = longi;
      const label = address;
  
      const url = Platform.select({
        ios: 'maps:' + latitude + ',' + longitude + '?q=' + label,
        android: 'geo:' + latitude + ',' + longitude + '?q=' + label,
      });
  
      Linking.canOpenURL(url).then(supported => {
        if (supported) {
          return Linking.openURL(url);
        } else {
          const browser_url =
            'https://www.google.de/maps/@' +
            latitude +
            ',' +
            longitude +
            '?q=' +
            label;
          return Linking.openURL(browser_url);
        }
      });
    };

  const RequestButton = () => {
    if (buttonEvent == 'accept') {
      return (
        <View
          style={[
            styles.buttonContainer,
            { alignItems: 'center', justifyContent: 'center' },
          ]}
        >
          <TouchableOpacity style={[styles.acceptButton, { width: 100 }]}>
            <Text style={styles.buttonText}>Accept</Text>
          </TouchableOpacity>
        </View>
      );
    } else if (buttonEvent == 'deny') {
      return (
        <View
          style={[
            styles.buttonContainer,
            { alignItems: 'center', justifyContent: 'center' },
          ]}
        >
          <TouchableOpacity
            style={styles.denyButton}
            onPress={() => requestDeny()}
          >
            <Text style={styles.buttonText}>Deny</Text>
          </TouchableOpacity>
        </View>
      );
    } else {
      return (
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.acceptButton}
            onPress={() => requestAccept()}
          >
            <Text style={styles.buttonText}>Accept</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.denyButton}
            onPress={() => requestDeny()}
          >
            <Text style={styles.buttonText}>Deny</Text>
          </TouchableOpacity>
        </View>
      );
    }
  };
  const { currentMessage } = props;
// console.log('current message... ',currentMessage)
  if (currentMessage.type === 'actionable') {
    return (
      <View   
        style={[
          styles.wrapper,
          props.currentMessage.user._id == props.user._id
            ? styles.alignRight
            : styles.alignLeft,
          { flexDirection: 'row' },
        ]}
      >
        {props.currentMessage.user._id != props.user._id && (
          <Avatar
            imageStyle={{ left: styles.avatar }}
            currentMessage={currentMessage}
            position="left"
          />
        )}
        <View
          style={[
            styles.bubbleContainer,
            props.currentMessage.user._id == props.user._id
              ? styles.senderBubble
              : styles.receiverBubble,
          ]}
        >
          <ParsedText
            style={{
              ...styles.fileText,
              color:
                currentMessage.user._id === props.user._id
                  ? COLORS.white
                  : COLORS.black,
            }}
          >
            {currentMessage.text}
          </ParsedText>
          <RequestButton />

          <View style={styles.infoRow}>
            <View style={{ flexDirection: 'row' }}>
              <Text
                style={[
                  styles.time,
                  {
                    color:
                      currentMessage.user._id === props.user._id
                        ? COLORS.white
                        : COLORS.black,
                  },
                ]}
              >
                {moment(currentMessage.createdAt).format('hh:mm A')}
              </Text>
              {props.currentMessage.user._id == props.user._id && (
                <Text style={styles.readStatus}>{isRead ? '✓✓' : '✓'}</Text>
              )}
            </View>
          </View>
        </View>
      </View>
    );
  } else if (currentMessage.type === 'location') {
    return (
      <TouchableOpacity
      onPress={() =>
          handlePress(
            currentMessage.location.latitude,
            currentMessage.location.longitude,
            currentMessage.location.address,
          )
        }
        style={[
          props.currentMessage.user._id == props.user._id
            ? styles.mapRight
            : styles.mapLeft,
          { marginHorizontal: 11 },
        ]}
      >
        <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
          {props.currentMessage.user._id != props.user._id && (
            <Avatar
              imageStyle={{ left: styles.avatar }}
              currentMessage={currentMessage}
              position="left"
            />
          )}
          <View
            style={[
              styles.mapContainer,
              props.currentMessage.user._id == props.user._id
                ? styles.senderBubble
                : styles.receiverBubble,
            ]}
          >
            <MapView
              style={styles.map}
              region={{
                latitude: currentMessage.location.latitude,
                longitude: currentMessage.location.longitude,
                latitudeDelta: 0.0922,
                longitudeDelta: 0.0421,
              }}
              scrollEnabled={false}
              zoomEnabled={false}
              pitchEnabled={false}
              rotateEnabled={false}
            >
              <Marker
                coordinate={{
                  latitude: currentMessage.location.latitude,
                  longitude: currentMessage.location.longitude,
                }}
                title="My Location"
                description="This is a marker example"
              />
            </MapView>
            <View style={styles.infoRow}>
              <View style={{ flexDirection: 'row' }}>
                <Text
                  style={[
                    styles.time,
                    {
                      color:
                        currentMessage.user._id === props.user._id
                          ? COLORS.white
                          : COLORS.black,
                    },
                  ]}
                >
                  {moment(currentMessage.createdAt).format('hh:mm A')}
                </Text>
                {props.currentMessage.user._id == props.user._id && (
                  <Text style={styles.readStatus}>{isRead ? '✓✓' : '✓'}</Text>
                )}
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  } else if (currentMessage.type === 'media') {
    //console.log('mmmmmmmeeedddd',currentMessage.image_url) 
    return (
      <View
        style={[
          styles.wrapper,
          props.currentMessage.user._id == props.user._id
            ? styles.alignRight
            : styles.alignLeft,
        ]}
      >
        {/* Avatar on left only for receiver */}
        {props.currentMessage.user._id != props.user._id && (
          <Avatar
            imageStyle={{ left: styles.avatar }}
            currentMessage={currentMessage}
            position="left"
          />
        )}

        <View
          style={[
            styles.bubbleContainer,
            props.currentMessage.user._id == props.user._id
              ? styles.senderBubble
              : styles.receiverBubble,
          ]}
        >
          <ImageBubble
            imageUrl={
              currentMessage.image_url
                ? currentMessage.image_url
                : 'https://picsum.photos/400/300'
            }
            fileName="received_1.jpg"
            sender={false}
          />

          <View style={styles.infoRow}>
            <View style={{ flexDirection: 'row' }}>
              <Text
                style={[
                  styles.time,
                  {
                    color:
                      currentMessage.user._id === props.user._id
                        ? COLORS.white
                        : COLORS.black,
                  },
                ]}
              >
                {moment(currentMessage.createdAt).format('hh:mm A')}
              </Text>
              {props.currentMessage.user._id == props.user._id && (
                <Text style={styles.readStatus}>{isRead ? '✓✓' : '✓'}</Text>
              )}
            </View>
          </View>
        </View>
      </View>
    );
  } else if (currentMessage.status === 'error') {
    return (
      <View
        style={[
          props.currentMessage.user._id == props.user._id
            ? styles.mapRight
            : styles.mapLeft,
          { marginHorizontal: 11 },
        ]}
      >
        <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
          {props.currentMessage.user._id != props.user._id && (
            <Avatar
              imageStyle={{ left: styles.avatar }}
              currentMessage={currentMessage}
              position="left"
            />
          )}
          <View style={styles.uploadingContainer}>
            <Image
              source={{ uri: currentMessage.image }}
              style={styles.imagePreview}
              blurRadius={8}
            />
            <View style={styles.progressOverlay}>
              <Text style={styles.progressText}>image send failed !</Text>
              <View style={styles.infoRow}>
                <View style={{ flexDirection: 'row' }}>
                  <Text
                    style={[
                      styles.time,
                      {
                        color:
                          currentMessage.user._id === props.user._id
                            ? COLORS.white
                            : COLORS.white,
                      },
                    ]}
                  >
                    {moment(currentMessage.createdAt).format('hh:mm A')}
                  </Text>
                  <Icon
                    name="error-outline"
                    size={20}
                    color="red"
                    style={{ marginTop: -4 }}
                  />
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>
    );
  } else if (currentMessage.type === 'uploading') {
    return (
      <View
        style={[
          props.currentMessage.user._id == props.user._id
            ? styles.mapRight
            : styles.mapLeft,
          { marginHorizontal: 11 },
        ]}
      >
        <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
          {props.currentMessage.user._id != props.user._id && (
            <Avatar
              imageStyle={{ left: styles.avatar }}
              currentMessage={currentMessage}
              position="left"
            />
          )}
          <View style={styles.uploadingContainer}>
            <Image
              source={{ uri: currentMessage.image }}
              style={styles.imagePreview}
              blurRadius={8}
            />
            <View style={styles.progressOverlay}>
              <Text style={styles.progressText}>
                Uploading: {currentMessage.progress || 0}%
              </Text>
              <View style={styles.progressBar}>
                <View
                  style={[
                    styles.progressFill,
                    { width: `${currentMessage.progress || 0}%` },
                  ]}
                />
              </View>
              <View style={styles.infoRow}>
                <View style={{ flexDirection: 'row' }}>
                  <Text
                    style={[
                      styles.time,
                      {
                        color:
                          currentMessage.user._id === props.user._id
                            ? COLORS.white
                            : COLORS.white,
                      },
                    ]}
                  >
                    {moment(currentMessage.createdAt).format('hh:mm A')}
                  </Text>
                  {props.currentMessage.user._id == props.user._id && (
                    <Text style={styles.readStatus}>{isRead ? '✓✓' : '✓'}</Text>
                  )}
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>
    );
  } else {
    return (
      <View
        style={[
          styles.wrapper,
          props.currentMessage.user._id == props.user._id
            ? styles.alignRight
            : styles.alignLeft,
        ]}
      >
        {/* Avatar on left only for receiver */}
        {props.currentMessage.user._id != props.user._id && (
          <Avatar
            imageStyle={{ left: styles.avatar }}
            currentMessage={currentMessage}
            position="left"
          />
        )}

        <View
          style={[
            styles.bubbleContainer,
            props.currentMessage.user._id == props.user._id
              ? styles.senderBubble
              : styles.receiverBubble,
          ]}
        >
          <ParsedText
            style={{
              ...styles.fileText,
              color:
                currentMessage.user._id === props.user._id
                  ? COLORS.white
                  : COLORS.black,
            }}
          >
            {currentMessage.text}
          </ParsedText>

          <View style={styles.infoRow}>
            <View style={{ flexDirection: 'row' }}>
              <Text
                style={[
                  styles.time,
                  {
                    color:
                      currentMessage.user._id === props.user._id
                        ? COLORS.white
                        : COLORS.black,
                  },
                ]}
              >
                {moment(currentMessage.createdAt).format('hh:mm A')}
              </Text>
              {props.currentMessage.user._id == props.user._id && (
                <Text style={styles.readStatus}>{isRead ? '✓✓' : '✓'}</Text>
              )}
            </View>
          </View>
        </View>
      </View>
    );
  }
};
export default renderMessage;
const styles = StyleSheet.create({
  bubble: {
    backgroundColor: '#e4e4e4',
    borderRadius: 10,
    padding: 10,
    margin: 5,
    maxWidth: '80%',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  acceptButton: {
    backgroundColor: COLORS.green,
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    marginRight: 5,
  },
  denyButton: {
    backgroundColor: COLORS.red,
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    marginRight: 5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  avatar: {
    borderRadius: 20,
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginVertical: 6,
    paddingHorizontal: 10,
  },
  alignLeft: {
    justifyContent: 'flex-start',
  },
  alignRight: {
    justifyContent: 'flex-end',
  },
  bubbleContainer: {
    maxWidth: '72%',
    padding: 10,
    borderRadius: 16,
    borderBottomLeftRadius: 0,
  },
  senderBubble: {
    backgroundColor: colors.theme_fg,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 4,
  },
  receiverBubble: {
    backgroundColor: '#F0F0F0',
    borderBottomRightRadius: 16,
    borderBottomLeftRadius: 4,
  },
  username: {
    fontSize: responsiveFontSize(1.3),
    fontWeight: '400',
    color: '#555',
    marginBottom: 4,
  },
  messageText: {
    fontSize: 16,
    color: '#fff',
    lineHeight: 22,
  },
  time: {
    fontSize: 11,
    color: '#eee',
    marginRight: 6,
  },
  readStatus: {
    fontSize: responsiveFontSize(1.5),
    fontWeight: '600',
    color: COLORS.white,
  },
  fileText: {
    fontSize: responsiveFontSize(1.7),
    lineHeight: 20,
    marginTop: 5,
    marginBottom: 5,
    marginRight: 10,
    fontWeight: '500',
  },
  mapContainer: {
    width: width * 0.6,
    height: 160,
    borderRadius: 10,
    overflow: 'hidden',
    marginTop: 5,
  },
  map: {
    flex: 1,
  },
  mapRight: {
    alignItems: 'flex-end',
  },
  mapLeft: {
    alignItems: 'flex-start',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10,
    paddingHorizontal: 8,
  },
  uploadingContainer: {
    backgroundColor: COLORS.grey,
    borderRadius: 10,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 4,
    maxWidth: '55%',
  },
  imagePreview: {
    width: 200,
    height: 150,
    resizeMode: 'cover',
  },
  progressOverlay: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: 8,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  progressText: {
    color: '#fff',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 4,
  },
  progressBar: {
    height: 6,
    width: '100%',
    backgroundColor: '#ccc',
    borderRadius: 3,
  },
  progressFill: {
    height: 6,
    backgroundColor: '#4caf50',
    borderRadius: 3,
  },
});
