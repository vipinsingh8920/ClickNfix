import { StyleSheet, Text, View } from 'react-native';
import axios from 'axios';
import { api_url, send_message } from '../../config/Constants';
import { post } from '../../components/axios';

const SendMessage = async (
  text: any,
  image_url: any,
  type: any,
  user_id: any,
  user_name: any,
  user_avatar: any,
  location_latitude: any,
  longitude_longitude: any,
  sender_id: any,
  receiver_id: any,
  address: any,
) => {
  try {
    const response = await post(send_message, {
      text: text,
      image_url: image_url,
      createdAt: new Date(),
      type: type,
      user_id: user_id,
      user_name: user_name,
      user_avatar: user_avatar,
      location_latitude: location_latitude,
      longitude_longitude: longitude_longitude,
      sender_id: sender_id,
      receiver_id: receiver_id,
      address: address,
    });
    return response.data;
  } catch (error: any) {
    if (error.response) {
      console.error('API error:', error.response.data);
    } else {
      console.error('Network or unknown error:', error.message);
    }
  }
};

export default SendMessage;

const styles = StyleSheet.create({});
