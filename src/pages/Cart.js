import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import "../styles/Cart.css";

const Cart = () => {
  const { cart, removeFromCart } = useContext(CartContext);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="container py-5">
      <h1 className="mb-4">My Cart 🛒</h1>

      {cart.length === 0 && <p>Your cart is empty</p>}

      {cart.map((c) => (
        <div className="cart-row" key={c.id}>
          <img src={c.image} alt={c.name} />

          <div className="info">
            <h5>{c.name}</h5>
            <p>{c.price}$ × {c.qty}</p>
          </div>

          <button
            className="btn btn-sm btn-danger"
            onClick={() => removeFromCart(c.id)}
          >
            Remove
          </button>
        </div>
      ))}

      {cart.length > 0 && (
        <>
          <h4 className="mt-4">Total: {total}$</h4>

          <Link to="/Order">
            <button className="btn btn-dark mt-3">
              Proceed to Order
            </button>
          </Link>
        </>
      )}
    </div>
  );
};

export default Cart;

