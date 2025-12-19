import axios from 'axios';
import { api_url } from '../config/Constants';
import { AsyncGet } from './AsyncGetSet';

export const postData = async (api: string, body: any) => {
  try {
    const res = await axios.post(api_url + api, body, {
      headers: {
        Accept: 'application/json',
      },
    });
    return res.data;
  } catch (error) {
    return error;
  }
};

export const uploadImage = async (
  imageUri: string,
  onProgress: any,
  api: string,
) => {
  const formData = new FormData();
  formData.append('image', {
    uri: imageUri,
    name: 'photo.jpg',
    type: 'image/jpeg',
  });

  const response = await axios.post(api_url + api, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress: (progressEvent: any) => {
      const progress = Math.round(
        (progressEvent.loaded * 100) / progressEvent.total,
      );
      onProgress(progress);
    },
  });
  console.log(response.data);
  return response.data.image_url;
};

const api = axios.create({
  baseURL: api_url,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Get token from storage
const getAuthHeader = async () => {
  const token = await AsyncGet('auth_token', 'string');
  if (token) {
    return {
      'Content-Type': 'multipart/form-data',
      Authorization: `Bearer ${token}`,
    };
  }
  return {};
};
// GET
export const get = async (path: string, params?: Record<string, any>) => {
  const headers = await getAuthHeader();
  return api.get(path, { params, headers });
};

// POST
export const post = async (path: string, data?: Record<string, any>) => {
  const headers = await getAuthHeader();
  return api.post(path, data, { headers });
};
