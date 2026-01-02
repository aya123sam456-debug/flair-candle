import { useEffect, useState } from "react";
import "../styles/Scent.css";
import { getScents } from "../services/api";

const Scents = () => {
  const [scents, setScents] = useState([]);

  useEffect(() => {
    getScents()
      .then((res) => setScents(res.data || []))
      .catch((err) => {
        console.error("Error loading scents:", err);
        setScents([]);
      });
  }, []);

  return (
    <div className="scent-page container py-5">
      <h1 className="text-center fw-bold mb-5">
        Available Scents
      </h1>

      <div className="row g-4">
        {scents.map((s) => (
          <div className="col-md-4" key={s.id}>
            <div className="scent-card">
       
              <h4>{s.name}</h4>
              <p>{s.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Scents;
