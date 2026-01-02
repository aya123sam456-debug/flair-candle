import { useEffect, useState } from "react";
import "../styles/Admin.css";
import { getCandles, addCandle, updateCandle, deleteCandle } from "../services/api";

const AdminCandles = () => {
  const [candles, setCandles] = useState([]);
  const [form, setForm] = useState({ name: "", image: "", price: "" });
  const [editId, setEditId] = useState(null);

  const load = () => {
    getCandles().then((res) => setCandles(res.data));
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim()) return;
    if (!form.image.trim()) return;
    if (!form.price) return;

    try {
      if (editId) {
        await updateCandle(editId, { name: form.name, image: form.image, price: form.price });
      } else {
        await addCandle({ name: form.name, image: form.image, price: form.price });
      }

      setForm({ name: "", image: "", price: "" });
      setEditId(null);
      load();
    } catch (err) {
      console.log(err);
      alert("Error saving candle. Check backend.");
    }
  };

  const startEdit = (c) => {
    setEditId(c.id);
    setForm({ name: c.name, image: c.image, price: c.price });
  };

  const remove = async (id) => {
    await deleteCandle(id);
    load();
  };

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-3">Admin - Candles</h2>

      <form className="admin-form" onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          placeholder="Candle name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="form-control mb-2"
          placeholder="Image URL (example: https://...)"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
        />
        <input
          className="form-control mb-2"
          placeholder="Price (number)"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <button className="btn admin-save" type="submit">
          {editId ? "Update Candle" : "Add Candle"}
        </button>

        {editId && (
          <button
            className="btn admin-cancel ms-2"
            type="button"
            onClick={() => {
              setEditId(null);
              setForm({ name: "", image: "", price: "" });
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <div className="mt-4">
        {candles.map((c) => (
          <div className="admin-row" key={c.id}>
            <div>
              <b>{c.name}</b> — {c.price}$
            </div>
            <div>
              <button className="btn btn-sm" onClick={() => startEdit(c)}>
                Edit
              </button>
              <button className="btn btn-sm ms-2" onClick={() => remove(c.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminCandles;
