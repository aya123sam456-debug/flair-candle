import { useEffect, useState } from "react";
import "../styles/Admin.css";
import { getRegistrations } from "../services/api";

const AdminRegistrations = () => {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    getRegistrations().then((res) => setRows(res.data));
  }, []);

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-3">Admin - Course Registrations</h2>

      <div className="table-responsive">
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>ID</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Message</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>{r.full_name}</td>
                <td>{r.email}</td>
                <td>{r.message}</td>
                <td>{r.created_at}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminRegistrations;
