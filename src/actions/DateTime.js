export const UPDATE_BOOKING_DATE = 'UPDATE_BOOKING_DATE';
export const UPDATE_BOOKING_TIME = 'UPDATE_BOOKING_TIME';

export const updateBookingDate = (date) => ({
  type: UPDATE_BOOKING_DATE,
  payload: date,
});

export const updateBookingTime = (time) => ({
  type: UPDATE_BOOKING_TIME,
  payload: time,
});
