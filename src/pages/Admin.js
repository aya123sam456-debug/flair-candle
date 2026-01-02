import { Link } from "react-router-dom";
import "../styles/Admin.css";

const Admin = () => {
  return (
    <div className="admin-page container py-5 text-center">
      <h1 className="fw-bold mb-4">Admin Panel</h1>

      <div className="admin-buttons">
        <Link to="/Admin/Candles" className="btn admin-btn">Manage Candles</Link>
        <Link to="/Admin/Scents" className="btn admin-btn">Manage Scents</Link>
        <Link to="/Admin/Orders" className="btn admin-btn">View Orders</Link>
        <Link to="/Admin/Registrations" className="btn admin-btn">Course Registrations</Link>
      </div>
    </div>
  );
};

export default Admin;
