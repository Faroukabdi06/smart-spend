import { act } from "react";
import api from "../../api/api";
import { createAsyncThunk,createSlice } from "@reduxjs/toolkit";


export const createtransaction = createAsyncThunk(
    "createtransaction",
    async (transaction,{rejectWithValue}) =>{
        try{
            const response = await api.post("/transactions/create/transaction",transaction)
            return response.data
        }catch (error){
            return rejectWithValue(error.response?.data || "Failed to create transaction")
        }
    }
)

export const getalltransactions = createAsyncThunk(
    "getalltransactions",
    async (_,{rejectWithValue})=>{
        try{
            const response = await api.get("/transactions/transaction")
            return response.data
        }catch (error){
            return rejectWithValue(error.response?.data || "Failed to fetch data")
        }
    }
)

export const gettransaction = createAsyncThunk(
    "gettransaction",
    async (id,{rejectWithValue})=>{
        try{
            const response = await api.get(`/transactions/transaction/${id}`)
            return response.data
        }catch (error){
            return rejectWithValue(error.response?.data || "couldn't get data")
        }
    }
)

export const updatetransaction =createAsyncThunk(
    "updatetransaction",
    async ({id,transaction},{rejectWithValue})=>{
        try{
            const response = await api.patch(`/transactions/transaction/${id}`,transaction)
            return response.data
        }catch (error){
            return rejectWithValue(error.response?.data || "Update failed")
        }
    }
)
export const deletetransaction =createAsyncThunk(
    "deletetransaction",
    async (id,{rejectWithValue})=>{
        try{
            const response = await api.delete(`/transactions/transaction/${id}`)
            return response.data
        }catch (error){
            return rejectWithValue(error.response?.data || "failed to delete")
        }
    }
)

const initialState = {
    transaction : [],
    loading : false,
    error : null,

}

export const transactionSlice = createSlice({
    name :"transaction",
    initialState,
    reducers: {
    clearTransaction(state) {
      state.transaction = null;
    },
    },
    extraReducers : (builder)=>{
        builder

        .addCase(createtransaction.pending,(state)=>{
            state.loading = true
        })
        .addCase(createtransaction.fulfilled,(state,action)=>{
            state.loading = false
        })
        .addCase(createtransaction.rejected,(state,action)=>{
            state.loading =false
            state.error = action.payload?.msg || "Failed"
        })

        .addCase(getalltransactions.pending,(state)=>{
            state.loading = true
        })
        .addCase(getalltransactions.fulfilled,(state,action)=>{
            state.loading = false
            state.transaction = action.payload.transactions
        })
        .addCase(getalltransactions.rejected,(state,action)=>{
            state.loading = false
            state.error = action.payload?.msg || "Failed to fetch"
        })
        .addCase(gettransaction.pending,(state)=>{
            state.loading = true
        })
        .addCase(gettransaction.fulfilled,(state,action)=>{
            state.loading = false
            state.transaction = action.payload
        })
        .addCase(gettransaction.rejected,(state,action)=>{
            state.loading = false
            state.error = action.payload?.msg || "Failed to fetch"
        })
        .addCase(updatetransaction.pending,(state)=>{
            state.loading = true
        })
        .addCase(updatetransaction.fulfilled,(state,action)=>{
            state.loading = false
            state.transaction = action.payload?.transaction
        })
        .addCase(updatetransaction.rejected,(state,action)=>{
            state.loading = false
            state.error = action.payload?.msg || "Failed to update"
        })
        .addCase(deletetransaction.pending,(state)=>{
            state.loading = true
        })
        .addCase(deletetransaction.fulfilled,(state,action)=>{
            state.loading = false
        })
        .addCase(deletetransaction.rejected,(state,action)=>{
            state.loading = false
            state.error = action.payload?.msg || "Failed to delete"
        })

    }

})

export const { clearTransaction } = transactionSlice.actions;
export default transactionSlice.reducer