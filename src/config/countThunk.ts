
import { createAsyncThunk } from '@reduxjs/toolkit';
import { get } from '../vendorFile/utils/network/Network';

interface FetchCountParams {
  userType: 'customer' | 'vendor';
  userId?: string; // optional, only for customer
}
 
export const fetchRequestCount = createAsyncThunk<
  number,               // return type
  FetchCountParams,     // parameter type
  { rejectValue: string }
>(
  'count/fetchRequestCount',
  async ({ userType, userId }, { rejectWithValue }) => {
    try {
      let url = '';
      if (userType === 'customer') {
        if (!userId) throw new Error('UserId is required for customer');
        url = `customer/qutation-count/${userId}`;
      } else if (userType === 'vendor') {
        url = 'emergency-request/count';
      }

      const response = await get(url);
      return response?.data?.count || 0;
    } catch (error: any) {
      return rejectWithValue(error?.message || 'Failed to fetch count');
    }
  }
);
