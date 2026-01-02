import { useState, useContext } from "react";
import "../styles/Order.css";
import { CartContext } from "../context/CartContext";
import { placeOrder } from "../services/api";

const Order = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    notes: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const { cart, clearCart } = useContext(CartContext);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim()) return;
    if (!form.phone.trim()) return;
    if (!form.address.trim()) return;

    if (cart.length === 0) {
      setErrorMsg("Your cart is empty. Add candles first.");
      return;
    }

    // Build items for backend (order_items table)
    const items = cart.map((x) => ({
      candle_name: x.name,
      price: x.price,
      quantity: x.qty,
    }));

    try {
      await placeOrder({
        full_name: form.name,
        phone: form.phone,
        address: form.address,
        notes: form.notes,
        items: items,
      });

      setSubmitted(true);
      clearCart();
      setErrorMsg("");
    } catch (err) {
      console.log(err);
      setErrorMsg("Order failed. Check backend and database.");
    }
  };

  return (
    <div className="order-page container py-5">
      <h1 className="text-center fw-bold mb-4">Place Your Order</h1>

      <form className="order-form mx-auto" onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          type="text"
          className="form-control"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Enter your full name"
        />

        <label>Phone Number</label>
        <input
          type="text"
          className="form-control"
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          placeholder="Enter your phone number"
        />

        <label>Address</label>
        <textarea
          className="form-control"
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          rows="3"
          placeholder="Enter your complete address"
        />

        <label>Notes (Optional)</label>
        <textarea
          className="form-control"
          rows="3"
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          placeholder="Any additional notes..."
        />

        <button className="btn submit-order-btn mt-3" type="submit">
          Submit Order
        </button>

        {errorMsg && <p className="mt-3">{errorMsg}</p>}
      </form>

      {submitted && (
        <p className="success-msg mt-3">Thank you for your order! ✅</p>
      )}
    </div>
  );
};

export default Order;
