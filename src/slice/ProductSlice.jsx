import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import { product } from "./ProductServices";

export const getProduct= createAsyncThunk("product/getproduct",async()=>
{
    try {
        const data = await product();
        return data;
        
    } catch (error) {
        console.log("error",error);
        throw error.message || "failed";
    }
});

const productslice= createSlice({
    name:"product",
    initialState:{
        productData:[],
        loading:false,
        error:null,
    },
    reducers:{},
    extraReducers:(builder)=>
    {
        builder.addCase(getProduct.pending,(state)=>
        {
            state.loading=true;
        })
        .addCase(getProduct.fulfilled,(state,action)=>
        {
            state.loading=false;
            state.productData=action.payload;
            state.message =action.payload.message;
        })
         .addCase(getProduct.rejected,(state,action)=>
        {
            state.loading=false
            state.error=action.error.message;
        })
    }
});
export default productslice.reducer;
