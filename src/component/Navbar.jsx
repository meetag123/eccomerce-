// import React from 'react';
// import { Link } from 'react-router-dom';

// const Navbar = () => {
//   return (
//     <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-md">
//       <Link
//         to="/"
//         className="text-2xl font-bold tracking-wide text-blue-600 transition duration-300 hover:text-blue-800"
//       >
//         Infolanze
//       </Link>

//       <div className="flex items-center space-x-4">
//         <Link
//           to="/"
//           className="px-4 py-2 text-sm font-semibold text-gray-700 transition duration-300 rounded-full hover:bg-blue-50 hover:text-blue-700"
//         >
//           Home
//         </Link>

//         <Link
//           to="/cart"
//           className="px-4 py-2 text-sm font-semibold text-white transition duration-300 bg-blue-600 rounded-full hover:bg-blue-700"
//         >
//           Add to Cart
//         </Link>

//         <Link
//           to="/fav"
//           className="px-4 py-2 text-sm font-semibold text-blue-600 transition duration-300 border border-blue-600 rounded-full hover:bg-blue-50"
//         >
//           Favourites
//         </Link>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, Heart, Home } from "lucide-react";

const Navbar = () => {
  const { pathname } = useLocation();

  const isActive = (path) =>
    pathname === path ? "bg-blue-100 text-blue-700" : "text-gray-600";

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-8 py-4 bg-white shadow-sm">
      <Link
        to="/"
        className="text-2xl font-bold tracking-wide text-blue-600 transition duration-300 hover:text-blue-800"
      >
        Infolanze
      </Link>

      <div className="flex items-center gap-3">
        <Link
          to="/"
          className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition duration-300 rounded-full hover:bg-blue-50 ${isActive("/")}`}
        >
          <Home size={16} />
          Home
        </Link>

        <Link
          to="/cart"
          className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition duration-300 rounded-full hover:bg-blue-50 ${isActive("/cart")}`}
        >
          <ShoppingCart size={16} />
          Cart
        </Link>

        <Link
          to="/fav"
          className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition duration-300 rounded-full hover:bg-blue-50 ${isActive("/fav")}`}
        >
          <Heart size={16} />
          Favourites
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
