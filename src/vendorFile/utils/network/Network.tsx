// simpleApi.ts
import axios from 'axios';
import { AsyncGet } from '../AsyncGetSet';
// export const  img_url= 'https://rohanwedspallabi.com/';
// const BASE_URL = 'https://rohanwedspallabi.com/api/';
// export const GET_BASE_URL = 'https://rohanwedspallabi.com/api/';
export const img_url = 'https://clicknfix.io/';
const BASE_URL = 'https://clicknfix.io/api/';
export const GET_BASE_URL = 'https://clicknfix.io/api/';


const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Get token from storage
const getAuthHeader = async () => {
  const token = await AsyncGet('userDetail', 'array');
  if (token) {
    return {
      'Content-Type': 'multipart/form-data',
      Authorization: `Bearer ${token?.token}`,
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

// PUT
export const put = async (path: string, data?: Record<string, any>) => {
  const headers = await getAuthHeader();
  console.log(path);
  return api.put(path, data, { headers });
};

// DELETE
export const del = async (path: string) => {
  const headers = await getAuthHeader();
  return api.delete(path, { headers });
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
  console.log('object', GET_BASE_URL + api, formData);
  const headers = await getAuthHeader();
  const response = await axios.post(GET_BASE_URL + api, formData, {
    headers,
    onUploadProgress: (progressEvent: any) => {
      const progress = Math.round(
        (progressEvent.loaded * 100) / progressEvent.total,
      );
      onProgress(progress);
    },
  });
  return response?.data?.data?.image_url;
};
