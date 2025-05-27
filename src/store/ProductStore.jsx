import { configureStore } from "@reduxjs/toolkit";
import productslice from "../slice/ProductSlice";
import CartSlice from "../slice/CartSlice";
import FavouriteSlice from "../slice/FavouriteSlice";


const store= configureStore({
    reducer:{
        product:productslice,
        cart:CartSlice,
        favourite:FavouriteSlice
    }
})  
export default store;