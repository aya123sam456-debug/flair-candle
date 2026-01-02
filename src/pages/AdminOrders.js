import { useEffect, useState } from "react";
import "../styles/Admin.css";
import { getOrders } from "../services/api";

const AdminOrders = () => {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    getOrders().then((res) => setRows(res.data));
  }, []);

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-3">Admin - Orders</h2>

      <div className="table-responsive">
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Candle</th>
              <th>Price</th>
              <th>Qty</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td>{r.id}</td>
                <td>{r.full_name}</td>
                <td>{r.phone}</td>
                <td>{r.candle_name}</td>
                <td>{r.price}</td>
                <td>{r.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminOrders;
