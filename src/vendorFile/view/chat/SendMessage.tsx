import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import axios from 'axios';
// import { api_url, send_message } from '../../config/Constants';
import { post } from '../../utils/network/Network';

const SendMessage = async (
  text: any,
  image_url: any,
  type: any,
  user_id: any,
  user_name: any,
  user_avatar: any,
  location_latitude: any,
  longitude_longitude: any,
  address:any,
  sender_id: any,
  receiver_id: any,
) => {
  const data = {
    text: text,
    image_url: image_url,
    createdAt: new Date(),
    type: type,
    user_id: user_id,
    user_name: user_name,
    user_avatar: user_avatar,
    location_latitude: location_latitude,
    longitude_longitude: longitude_longitude,
    address:address,
    sender_id: sender_id,
    receiver_id: receiver_id,
  };
  console.log('message data...',data);
  try {
    const response = await post('send-message', data);
    console.log('response ...',response)
    return response.data;
  } catch (error: any) {
    if (error.response) {
      // Server responded with validation or other error
      console.error('API error:', error.response.data);
    } else {
      // Network error or other issues
      console.error('Network or unknown error:', error.message);
    }
  }
};

export default SendMessage;

const styles = StyleSheet.create({});
