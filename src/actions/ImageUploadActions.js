// src/actions/ImageUploadActions.js
import * as ActionTypes from './ActionTypes';

export const setImageUploading = (status) => ({
  type: ActionTypes.SET_IMAGE_UPLOADING,
  payload: status,
});

export const setImageUploadProgress = (progress) => ({
  type: ActionTypes.SET_IMAGE_UPLOAD_PROGRESS,
  payload: progress,
});

