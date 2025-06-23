
import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { Trash2, Minus, Plus, ShoppingCart, Images } from "lucide-react";
import {
  addToCart,
  clearcart,
  decreaseCart,
  gettotal,
  removetoCart,
} from "../slice/CartSlice";
import { loadRazorpayScript } from "../utils/loadRazorpay";
// Load Razorpay script dynamically
// const loadRazorpayScript = () => {
//   return new Promise((resolve) => {
//     const script = document.createElement("script");
//     script.src = "https://checkout.razorpay.com/v1/checkout.js";
//     script.onload = () => resolve(true);
//     script.onerror = () => resolve(false);
//     document.body.appendChild(script);
//   });
// };

const Cart = () => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(gettotal());
  }, [cart.cartItem, dispatch]);

  const handleremoveFromCart = (cartItem) => {
    dispatch(removetoCart(cartItem));
  };

  const handledecrease = (cartItem) => {
    dispatch(decreaseCart(cartItem));
  };

  const handleincrease = (cartItem) => {
    dispatch(addToCart(cartItem));
  };

  const handleclear = () => {
    dispatch(clearcart());
  };

  const handlePayment = async () => {
    const res = await loadRazorpayScript();
    if (!res) {
      alert("Razorpay SDK failed to load. Are you online?");
      return;
    }

    try {
      const orderRes = await fetch("http://localhost:4000/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: cart.cartTotalAmount }),
      });

      const orderData = await orderRes.json();
      console.log(orderData);

      const options = {
        key:"rzp_test_cK8BRBkH2czShk", // Replace with your Razorpay key_id
        amount: orderData.order.amount,
        currency: "INR",
        name: "My Store",
        description: "Product Checkout",
       order_id: orderData.order.id,
        callback_url:"http://localhost:4000/api/paymentverification",
        // handler: function (response) {
        //   alert("Payment Successful!");
        //   console.log(response);
        //   // Optional: You can send this response to your backend for verification
        // },
        theme: {
          color: "#3399cc",
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error("Payment Error:", error);
      alert("Something went wrong during payment!");
    }
  };

  return (
    <div className="min-h-screen px-6 py-10 bg-gray-100">
      <h2 className="flex items-center justify-center gap-2 mb-8 text-3xl font-bold text-center text-blue-700">
        <ShoppingCart size={28} /> Shopping Cart
      </h2>

      {cart?.cartItem?.length === 0 ? (
        <div className="space-y-6 text-center text-gray-600">
          <p className="text-xl">🛒 Your cart is empty</p>
          <Link
            to="/"
            className="inline-block px-6 py-2 text-white transition bg-blue-600 rounded hover:bg-blue-700"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <>
          {/* Header */}
          <div className="hidden grid-cols-5 gap-4 px-4 py-2 font-semibold text-gray-600 border-b border-gray-300 md:grid">
            <p className="col-span-2">Product</p>
            <p>Price</p>
            <p>Quantity</p>
            <p>Total</p>
          </div>

          {/* Cart Items */}
          <div className="space-y-6">
            {cart.cartItem?.map((item) => (
              <div
                key={item.id}
                className="grid items-center grid-cols-1 gap-4 p-4 bg-white rounded shadow-sm md:grid-cols-5"
              >
                <div className="flex items-center col-span-2 gap-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="object-contain w-20 h-20 bg-white rounded"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-800 line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500">{item.category}</p>
                    <button
                      className="flex items-center gap-1 mt-2 text-sm text-red-600 hover:underline"
                      onClick={() => handleremoveFromCart(item)}
                    >
                      <Trash2 size={16} />
                      Remove
                    </button>
                  </div>
                </div>

                <div className="font-medium text-gray-700">
                  ${item.price.toFixed(2)}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    className="p-1.5 bg-gray-200 rounded hover:bg-gray-300"
                    onClick={() => handledecrease(item)}
                  >
                    <Minus size={14} />
                  </button>
                  <div className="w-8 font-semibold text-center">
                    {item.cartQuantity}
                  </div>
                  <button
                    className="p-1.5 bg-gray-200 rounded hover:bg-gray-300"
                    onClick={() => handleincrease(item)}
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <div className="font-semibold text-gray-800">
                  ${(item.price * item.cartQuantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="flex flex-col items-center justify-between gap-6 mt-10 md:flex-row">
            <button
              className="px-6 py-2 text-white bg-red-500 rounded hover:bg-red-600"
              onClick={handleclear}
            >
              Clear Cart
            </button>

            <div className="w-full p-6 bg-white rounded shadow-md md:w-1/3 space-y-4">
              <div className="flex justify-between text-lg font-semibold">
                <span>Subtotal</span>
                <span>${cart.cartTotalAmount}</span>
              </div>

              <button
                onClick={handlePayment}
                className="w-full px-4 py-2 text-white bg-green-600 rounded hover:bg-green-700"
              >
                Pay Now
              </button>

              <div className="mt-2 text-center">
                <Link
                  to="/"
                  className="text-sm text-blue-600 hover:underline"
                >
                  ← Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
