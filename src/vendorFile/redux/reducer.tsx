import {createSlice } from '@reduxjs/toolkit'

import { addToken, signinUser, signupUser,updateProfile } from './action';
import { AsyncRemove, AsyncSet } from '../utils/AsyncGetSet';

const initialState = {
    token: null,
    loading: false,
    error: false,
    message: "",
    userData:[],
}

const Reducer = createSlice({
  name: 'user',
  initialState,
  reducers: {

    logout: (state, action) => {
        state.token = null
        AsyncRemove('userDetail');
    }

  },
  extraReducers: (builder) => {

    builder.addCase(addToken.fulfilled, (state, {payload}) => {
               state.loading = false;
                 if(payload?.data.status){
                  state.token = payload.data.token
                  state.loading = false;
                  state.userData = payload.data;
                  state.message=payload.data.message
                 }
    }),

        builder.addCase(addToken.pending, (state, action) => {
            state.loading = true
            }),

      builder.addCase(signupUser.fulfilled, (state, action) => {
        state.loading = false
        state.message="Registeration successsfull"
      }),
      builder.addCase(signupUser.pending, (state, action) => {
          state.loading = true
        }),  
      
        builder.addCase(signinUser.pending, (state, action) => {
          state.loading = true
        }),
  
      builder.addCase(signinUser.fulfilled, (state, {payload}) => {
             if(payload?.data.status){
                state.token = payload.data.token
                state.loading = false;
                state.userData = payload.data;
                state.message=payload.data.message
                AsyncSet('userDetail',payload,'array');
                AsyncSet('access_token',payload.data.token,'string');
             }else{
              state.loading = false;
             }
      }),
      builder.addCase(updateProfile.pending,(state, action)=>{
        state.loading = true
        state.message="";
      }),
      builder.addCase(updateProfile.fulfilled,(state, action)=>{
           try {
               
           } catch (error) {
            state.loading = false;
           }
            })


  },
})
export const { logout } = Reducer.actions
export default Reducer.reducer