import { createSlice } from "@reduxjs/toolkit";
import { Car, CarIcon } from "lucide-react";
import { ToastContainer, toast } from "react-toastify";

const initialState = {
  cartItem: localStorage.getItem("cartItem")
    ? JSON.parse(localStorage.getItem("cartItem"))
    : [],
  cartTotalQuantity: 0,
  cartTotalAmount: 0,
};
const CartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const itemIndex = state.cartItem.findIndex(
        (item) => item.id === action.payload.id
      );
      if (itemIndex >= 0) {
        state.cartItem[itemIndex].cartQuantity += 1;
        toast.info(
          `increased ${state.cartItem[itemIndex].category} cart quantity`,
          {
            position: "top-right",
          }
        );
      } else {
        const tempProduct = { ...action.payload, cartQuantity: 1 };
        state.cartItem.push(tempProduct);
        toast.success(`${action.payload.category} added to cart `, {
          position: "top-right",
        });
      }
      localStorage.setItem("cartItem", JSON.stringify(state.cartItem));
    },
    removetoCart(state, action) {
      const nextCartItems = state.cartItem.filter(
        (cartItems) => cartItems.id != action.payload.id
      );
      state.cartItem = nextCartItems;
      localStorage.setItem("cartItem", JSON.stringify(state.cartItem));
      toast.error(`${action.payload.category}  remove from cart`, {
        position: "top-right",
      });
    },
    decreaseCart(state, action) {
      const itemindex = state.cartItem.findIndex(
        (cartItems) => cartItems.id === action.payload.id
      );
      if (state.cartItem[itemindex].cartQuantity > 1) {
        state.cartItem[itemindex].cartQuantity -= 1;
        toast.info(` Decreased ${action.payload.category} Quantity`, {
          position: "top-right",
        });
      } else if (state.cartItem[itemindex].cartQuantity === 1) {
        const nextCartItems = state.cartItem.filter(
          (cartItems) => cartItems.id != action.payload.id
        );
        state.cartItem = nextCartItems;

        toast.error(`${action.payload.category}  remove from cart`, {
          position: "top-right",
        });
      }
    },
    clearcart(state, action) {
      state.cartItem = [];
      toast.error("Cart cleared", {
        position: "top-right",
      });
      localStorage.setItem("cartItem", JSON.stringify(state.cartItem));
    },
    gettotal(state, action) {
      let { total, quantity } = state.cartItem.reduce(
        (cartTotal, cartItem) => {
          const { price, cartQuantity } = cartItem;
          const itemTotal = price * cartQuantity;
          cartTotal.total += itemTotal;
          cartTotal.quantity += cartQuantity;
          return cartTotal;
        },
        {
          total: 0,
          quantity: 0,
        }
      );
      state.cartTotalQuantity = quantity;
      state.cartTotalAmount = total;
    },
  },
});
export const { addToCart, removetoCart, decreaseCart, clearcart, gettotal } =
  CartSlice.actions;
export default CartSlice.reducer;
