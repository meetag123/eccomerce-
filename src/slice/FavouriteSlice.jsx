import { createSlice } from "@reduxjs/toolkit";
import { act } from "react";
import { toast } from "react-toastify";

const initialState = {
  favouriteItems: localStorage.getItem("favouriteItems")
    ? JSON.parse(localStorage.getItem("favouriteItems"))
    : [],
};
const FavouriteSlice = createSlice({
  name: "favourite",
  initialState,
  reducers: {
    addtoFavourite(state, action) {
      const itemindex = state.favouriteItems.findIndex(
        (item) => item.id === action.payload.id
      );
      if (itemindex >= 0) {
        toast.info("Item already in favourites", { position: "top-right" });
      } else {
        state.favouriteItems.push(action.payload);
        localStorage.setItem(
          "favouriteItems",
          JSON.stringify(state.favouriteItems)
        );
        toast.success("Added to favourites", { position: "top-right" });
      }
    },
    removeFromFavourite(state, action) {
      state.favouriteItems = state.favouriteItems.filter(
        (item) => item.id !== action.payload.id
      );
      localStorage.setItem(
        "favouriteItems",
        JSON.stringify(state.favouriteItems)
      );

      toast.error("Removed from favourites", { position: "top-right" });
    },
  },
});
export const { addtoFavourite, removeFromFavourite } = FavouriteSlice.actions;
export default FavouriteSlice.reducer;
