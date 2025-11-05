import {createAsyncThunk,createSlice} from "@reduxjs/toolkit"
import api from "../../api/api"
import { act } from "react"


export const signup = createAsyncThunk(
    "signup",
    async (userData,{rejectWithValue}) => {
        try{
            const response = await api.post("/auth/signup",userData)
            return response.data
        }catch (error){
            return rejectWithValue(error.response?.data || {"msg":"signup failed"})
        }

    }
)

export const login = createAsyncThunk(
    "login",
    async (credentials,{rejectWithValue}) => {
        try{
            const response = await api.post("/auth/login",credentials)
            const { access_token,refresh_token,user } = response.data

            localStorage.setItem("token",access_token)
            localStorage.setItem("refreshtoken",refresh_token)

            return { access_token, refresh_token, user}
        }catch(error){
            return rejectWithValue(error.response?.data || {"msg":"login failed"})
        }
    }
)


export const refresh = createAsyncThunk(
    "refresh",
    async (refreshToken,{rejectWithValue}) => {
        try{
        const response = await api.post("/auth/refresh",{ refresh_token : refreshToken})
        return response.data
        }catch (error){
            return rejectWithValue(error.response?.msg || {"msg":"refresh token failed"})
        }
    }
)

export const profile = createAsyncThunk(
    "profile",
    async (_,{rejectWithValue})=>{
        try{
        const response = await api.get("/auth/profile")
        return response.data
        }catch (error){
            return rejectWithValue(error.response?.msg || "Falied to fetch profile")
        }

    }
)



export const authSlice = createSlice({
    name : "auth",
    initialState : {
        user : null,
        loading : false,
        access_token : null,
        refresh_token : null,
        error : null,
        Userprofile: null
    },
    reducers: {
        logout: (state) => {
        localStorage.removeItem("token");
        localStorage.removeItem("refreshtoken");
        state.user = null
        state.loading = false
        state.access_token = null
        state.refresh_token = null
        state.error = null
        state.Userprofile= null
        },
    },
    extraReducers : (builder)=>{
        builder

        .addCase(signup.pending,(state)=>{
            state.loading = true;
        })
        .addCase(signup.fulfilled,(state)=>{
            state.loading = false;
        })
        .addCase(signup.rejected,(state,action)=>{
            state.loading = false
            state.error = action.payload?.msg || "signup failed"
        })


        .addCase(login.pending,(state)=>{
            state.loading = true
        })
        .addCase(login.fulfilled,(state,action)=>{
            state.loading = false;
            state.access_token = action.payload.access_token
            state.user = action.payload.user
        })
        .addCase(login.rejected,(state,action)=>{
            state.loading =false
            state.error = action.payload?.msg || "Login failed"
        })


        .addCase(refresh.pending,(state)=>{
            state.loading = true
        })
        .addCase(refresh.fulfilled,(state,action)=>{
            state.loading = false
            state.access_token= action.payload.access_token
        })
        .addCase(refresh.rejected,(state,action)=>{
            state.loading = false
            state.error = action.payload?.msg || "token refresh failed"
        })
        .addCase(profile.pending,(state)=>{
            state.loading = true
        })
        .addCase(profile.fulfilled,(state,action)=>{
            state.loading = false
            state.Userprofile = action.payload
        })
        .addCase(profile.rejected,(state,action)=>{
            state.loading = false
            state.error = action.payload?.msg || "Failed to load profile"
        })


    }
})


export const { logout } = authSlice.actions;
export default authSlice.reducer