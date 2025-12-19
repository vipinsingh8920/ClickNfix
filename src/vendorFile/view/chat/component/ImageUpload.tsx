import axios from 'axios';
import { showError } from '../../../utils/Message';
import { api_url } from '../../../../config/Constants';
import {
  setImageUploading,
  setImageUploadProgress,
} from '../../../../actions/ImageUploadActions';

type UploadHelperProps = {
  image: any;
  dispatch: any;
  token: string;
};

const UploadHelper = async ({ image, dispatch, token }: UploadHelperProps) => {
  if (!image) {
    showError('Please select an image first');
    return { error: true };
  }

  dispatch(setImageUploading(true));
  dispatch(setImageUploadProgress(0));

  const formData = new FormData();
  formData.append('image', {
    uri: image.path,
    type: image.mime,
    name: image.filename || 'upload.jpg',
  });

  try {
    const response = await axios.post(
      api_url + 'emergency-request/upload-private-image',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        },
        onUploadProgress: progressEvent => {
          const total = progressEvent.total || image.size || 1;
          let percent = Math.round((progressEvent.loaded * 100) / total);
          if (percent > 100) percent = 100;

          dispatch(setImageUploadProgress(percent));
        },
      },
    );

    return response.data;
  } catch (error: any) {
    if (error.response) {
      const message =
        error.response.data?.errors?.image?.[0] || 'Upload failed';
      showError(message);
    } else if (error.request) {
      showError('Unable to reach the server.');
    } else {
      showError(error.message);
    }

    // 👇 return error flag
    return { error: true };
  } finally {
    dispatch(setImageUploading(false));
    dispatch(setImageUploadProgress(0));
  }
};

export default UploadHelper;
