// src/reducers/ImageUploadReducer.js
import * as Actions from '../actions/ActionTypes';

const initialState = {
  uploading: false,
  progress: 0,
  UserDetails:[]
};

const ImageUploadReducer = (state = initialState, action) => {
  switch (action.type) {
    case Actions.SET_IMAGE_UPLOADING:
      return {
        ...state,
        uploading: action.payload,
      };
    case Actions.SET_IMAGE_UPLOAD_PROGRESS:
      return {
        ...state,
        progress: action.payload,
      };
    default:
      return state;
  }
};

export default ImageUploadReducer;



