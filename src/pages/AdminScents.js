import { useEffect, useState } from "react";
import "../styles/Admin.css";
import {
  getScents,
  addScent,
  updateScent,
  deleteScent,
} from "../services/api";

const AdminScents = () => {
  const [scents, setScents] = useState([]);
  const [form, setForm] = useState({ name: "", description: "" });
  const [editId, setEditId] = useState(null);

  const load = () => {
    getScents().then((res) => setScents(res.data));
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim()) return;

    try {
      if (editId) {
        await updateScent(editId, form);
      } else {
        await addScent(form);
      }

      setForm({ name: "", description: "" });
      setEditId(null);
      load();
    } catch (err) {
      console.error(err);
      alert("Error saving scent. Check backend.");
    }
  };

  const startEdit = (s) => {
    setEditId(s.id);
    setForm({
      name: s.name,
      description: s.description || "",
    });
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this scent?")) return;
    await deleteScent(id);
    load();
  };

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-3">Admin – Scents</h2>

      <form className="admin-form" onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          placeholder="Scent name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />
        <input
  className="form-control mb-2"
  placeholder="Description"
  value={form.description}
  onChange={(e) =>
    setForm({ ...form, description: e.target.value })
  }
/>


        <button className="btn admin-save" type="submit">
          {editId ? "Update Scent" : "Add Scent"}
        </button>

        {editId && (
          <button
            type="button"
            className="btn admin-cancel ms-2"
            onClick={() => {
              setEditId(null);
              setForm({ name: "", description: "" });
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <div className="mt-4">
        {scents.map((s) => (
          <div className="admin-row" key={s.id}>
            <div>
              <b>{s.name}</b> — {s.description}
            </div>
            <div>
              <button
                className="btn btn-sm"
                onClick={() => startEdit(s)}
              >
                Edit
              </button>
              <button
                className="btn btn-sm ms-2"
                onClick={() => remove(s.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminScents;

