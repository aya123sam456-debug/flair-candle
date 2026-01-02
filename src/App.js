import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import { Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Tips from "./pages/Tips";
import Cart from "./pages/Cart";
import Course from "./pages/Course";
import Candle from "./pages/Candle";
import Scents from "./pages/Scents";
import Register from "./pages/Register";
import Order from "./pages/Order";

import Admin from "./pages/Admin";
import AdminCandles from "./pages/AdminCandles";
import AdminScents from "./pages/AdminScents";
import AdminOrders from "./pages/AdminOrders";
import AdminRegistrations from "./pages/AdminRegistrations";

import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <CartProvider>
      <NavBar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/Candle" element={<Candle />} />
        <Route path="/Scents" element={<Scents />} />

        <Route path="/Cart" element={<Cart />} />
        <Route path="/Order" element={<Order />} />

        <Route path="/Course" element={<Course />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/Tips" element={<Tips />} />

        {/* Admin */}
        <Route path="/Admin" element={<Admin />} />
        <Route path="/Admin/Candles" element={<AdminCandles />} />
        <Route path="/Admin/Scents" element={<AdminScents />} />
        <Route path="/Admin/Orders" element={<AdminOrders />} />
        <Route
          path="/Admin/Registrations"
          element={<AdminRegistrations />}
        />
      </Routes>

      <Footer />
    </CartProvider>
  );
}

export default App;

