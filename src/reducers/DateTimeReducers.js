import { UPDATE_BOOKING_DATE,UPDATE_BOOKING_TIME } from "../actions/DateTime";

const initialState = {
  bookingDate: null,
  bookingTime: null,
};

const DateTimeReducer = (state = initialState, action) => {
  switch (action.type) {
    case UPDATE_BOOKING_DATE:
      return {
        ...state,
        bookingDate: action.payload,
      };

    case UPDATE_BOOKING_TIME:
      return {
        ...state,
        bookingTime: action.payload,
      };

    default:
      return state;
  }
};

export default DateTimeReducer;
