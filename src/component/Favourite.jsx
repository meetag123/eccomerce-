import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromFavourite } from "../slice/FavouriteSlice";
import { Heart, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { ToastContainer } from "react-toastify";

const Favourite = () => {
  const { favouriteItems } = useSelector((state) => state.favourite);
  const dispatch = useDispatch();

  const handleRemove = (item) => {
    dispatch(removeFromFavourite(item));
  };

  return (
    <div className="min-h-screen px-6 py-10 bg-gray-100">
      <h2 className="flex items-center justify-center gap-2 mb-8 text-3xl font-bold text-center text-pink-600">
        <Heart size={28} /> Your Favourites
      </h2>

      {favouriteItems.length === 0 ? (
        <div className="space-y-6 text-center text-gray-600">
          <p className="text-xl">💔 No items in your favourites</p>
          <Link
            to="/"
            className="inline-block px-6 py-2 text-white transition bg-pink-600 rounded hover:bg-pink-700"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {favouriteItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col p-4 transition bg-white border shadow-sm rounded-xl hover:shadow-lg"
            >
              <img
                src={item.image}
                alt={item.title}
                className="object-contain w-full h-48 mb-4 rounded-md"
              />

              <h2 className="mb-2 text-lg font-semibold text-gray-800 line-clamp-2">
                {item.title}
              </h2>
              <p className="mb-4 text-sm text-gray-600">${item.price}</p>

              <button
                onClick={() => handleRemove(item)}
                className="flex items-center justify-center w-full px-3 py-2 text-sm font-semibold text-red-600 transition border border-red-600 rounded-lg hover:bg-red-100"
              >
                <Trash2 size={16} className="mr-1" />
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
};

export default Favourite;
