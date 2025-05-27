import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router";
import Navbar from "./component/Navbar";
import ProductDetail from "./component/ProductDetail";
import Cart from "./component/Cart";
import Favourite from "./component/Favourite";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


const App = () => {
  return (
    <>
      <Router>
        <ToastContainer/>
        <Navbar />
        <Routes>
          <Route path="/" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart/>} />
          <Route path="/fav" element={<Favourite/>} />
        </Routes>
      </Router>
    </>
  );
};

export default App;
