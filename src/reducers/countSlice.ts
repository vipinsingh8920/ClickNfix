import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { fetchRequestCount } from '../config/countThunk';
import { fetchChatCount } from '../config/msgCountThunk';

interface CountState {
  count: number;
  loading: boolean;
  chatCount:number
}

const initialState: CountState = {
  count: 0,
  chatCount:0,
  loading: false,
};

const countSlice = createSlice({
  name: 'count',
  initialState,
  reducers: {
    setCount: (state, action: PayloadAction<number>) => {
      state.count = action.payload;
    },
    resetCount: state => {
      state.count = 0;
    },
    setChatCount: (state, action: PayloadAction<number>) => {
      state.chatCount = action.payload;
    },
    resetChatCount: state => {
      state.chatCount = 0;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchRequestCount.pending, state => {
        state.loading = true;
      })
      .addCase(fetchRequestCount.fulfilled, (state, action) => {
        state.count = action.payload;
        state.loading = false;
      })
      .addCase(fetchRequestCount.rejected, state => {
        state.loading = false;
      });
      builder
      .addCase(fetchChatCount.pending, state => {
        state.loading = true;
      })
      .addCase(fetchChatCount.fulfilled, (state, action) => {
        state.chatCount = action.payload;
        state.loading = false;
      })
      .addCase(fetchChatCount.rejected, state => {
        state.loading = false;
      });
  },
});

export const { setCount, resetCount,setChatCount,resetChatCount } = countSlice.actions;
export default countSlice.reducer;
