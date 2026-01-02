import { useEffect, useState, useContext } from "react";
import { getCandles } from "../services/api";
import { CartContext } from "../context/CartContext";
import "../styles/Candle.css";

const Candle = () => {
  const [candles, setCandles] = useState([]);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    getCandles().then((res) => setCandles(res.data || []));
  }, []);

  return (
    <div className="container py-5">
      <h1 className="text-center mb-4">Our Candles 🕯️</h1>

      <div className="row">
        {candles.map((c) => (
          <div className="col-md-4 mb-4" key={c.id}>
            <div className="candle-card">
              <img src={c.image} alt={c.name} />
              <div className="card-body">
                <h5>{c.name}</h5>
                <p className="price">{c.price}$</p>

                <button
                  className="btn btn-dark w-100"
                  onClick={() => addToCart(c)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Candle;


