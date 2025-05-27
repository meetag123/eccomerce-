import React, { useEffect } from "react";
import { getProduct } from "../slice/ProductSlice";
import { useDispatch, useSelector } from "react-redux";
import { Heart, ShoppingCart } from "lucide-react"; // Icon library
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router";
import { addToCart, gettotal } from "../slice/CartSlice";
import { addtoFavourite } from "../slice/FavouriteSlice";

const ProductDetail = () => {
  const dispatch = useDispatch();

  const navigate = useNavigate();
  const { productData } = useSelector((state) => state.product);
 
  useEffect(() => {
    dispatch(getProduct());
     
  }, [dispatch]);

  const handleAddToCart = (product) => {

    dispatch(addToCart(product));
      dispatch(gettotal());
    // history.push('/cart')
    setTimeout(() => {
      navigate("/cart");
    }, 1500);
  };

  const handleAddToFavourite = (product) => {
    // toast.info(`❤️ "${product.title}" added to favourites!`);
    dispatch(addtoFavourite(product))
    setTimeout(() => {
      navigate("/fav");
    }, 1000);
  };

  return (
    <div className="min-h-screen px-4 py-8 bg-gray-100">
      <h1 className="mb-8 text-3xl font-bold text-center text-blue-700">
        Product Details
      </h1>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {productData?.map((product, index) => (
          <div
            key={product.id || index}
            className="flex flex-col p-4 transition bg-white border shadow-sm rounded-xl hover:shadow-lg"
          >
            <img
              src={product.image}
              alt={product.title}
              className="object-contain w-full h-48 mb-4 rounded-md"
            />

            <h2 className="mb-2 text-lg font-semibold text-gray-800 line-clamp-2">
              {product.title}
            </h2>
            <p className="mb-4 text-sm text-gray-600">${product.price}</p>

            <div className="flex justify-between gap-2 mt-auto">
              <button
                onClick={() => handleAddToCart(product)}
                className="flex items-center justify-center w-1/2 px-3 py-2 text-sm font-semibold text-white transition bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                <ShoppingCart size={16} className="mr-1" />
                Add to Cart
              </button>

              <button
                onClick={() => handleAddToFavourite(product)}
                className="flex items-center justify-center w-1/2 px-3 py-2 text-sm font-semibold text-blue-600 transition border border-blue-600 rounded-lg hover:bg-blue-100"
              >
                <Heart size={16} className="mr-1" />
                Favourite
              </button>
            </div>
          </div>
        ))}
      </div>
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
      />
    </div>
  );
};

export default ProductDetail;
