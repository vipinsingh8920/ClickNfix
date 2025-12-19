import { combineReducers } from '@reduxjs/toolkit';

import CurrentAddressReducer from './CurrentAddressReducer.js';
import ServiceOrderReducer from './ServiceOrderReducer.js';
import ImageUploadReducer from './ImageUploadReducer';
import DateTimeReducer from './DateTimeReducers.js';
import countReducer from './countSlice.ts'


const allReducers = combineReducers({
  current_location:CurrentAddressReducer,
  service_order:ServiceOrderReducer,
  image_upload: ImageUploadReducer,
  dateTime: DateTimeReducer,
  count:countReducer
});

export default allReducers;