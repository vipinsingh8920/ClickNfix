import { createAsyncThunk } from "@reduxjs/toolkit"
import { AsyncGet } from "../utils/AsyncGetSet";
import { post } from "../utils/network/Network";


export const addToken = createAsyncThunk(
    'addtoken',
    async () => {
        const result:any = await AsyncGet('userDetail','array');
        return  result;
    } 
) 


export const signupUser = createAsyncThunk(
    'signupuser',
    async (body:any) => {
        const result = await post('auth/register',body);
        return result;
    }
)

export const signinUser = createAsyncThunk(
    'signinuser',
    async (body:any) => {
        const result:any = await post('auth/login', body);
        console.log(result)
        return result;
    }
)
export const logout = createAsyncThunk(
    'logout',
    async (body) => {
        // const result = await postData('logout', body)
        // return result
    }
)
export const updateProfile=createAsyncThunk(
    'updateprofile',
    async(body:any)=>{
        // const result = await postData('auth/update-profile',body);
        // console.log('hjjhjhjhj',result)
        // const firebaseUserDetail:any = await profileUpdateData(result?.user?.user_detail?.firebase_user_id);
        // return {result,firebaseUserDetail}  
    }
)

