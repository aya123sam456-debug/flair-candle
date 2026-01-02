import { useState } from "react";
import "../styles/Register.css";
import { registerCourse } from "../services/api";

const RegisterForm = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [savedInfo, setSavedInfo] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    if (!form.email.trim()) return;

    try {
      await registerCourse({
        full_name: form.name,
        email: form.email,
        message: form.message,
      });

      setSavedInfo({
        full_name: form.name,
        email: form.email,
        message: form.message,
      });
      setSubmitted(true);
    } catch (err) {
      console.log(err);
      alert("Registration failed. Check backend/database.");
    }
  };

  return (
    <div className="register-form-container mx-auto">
      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          type="text"
          className="form-control"
          placeholder="Enter your name..."
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <label>Email</label>
        <input
          type="email"
          className="form-control"
          placeholder="Enter your email..."
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <label>Message (Optional)</label>
        <textarea
          className="form-control"
          rows="4"
          placeholder="Write a note..."
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />

        <button className="btn submit-btn mt-3" type="submit">
          Register
        </button>
      </form>

      {submitted && savedInfo && (
        <div className="success-msg mt-3">
          <p>Thank you! We will contact you soon. ✅</p>
          <p><b>Your Registration Info:</b></p>
          <p>Name: {savedInfo.full_name}</p>
          <p>Email: {savedInfo.email}</p>
          {savedInfo.message && <p>Message: {savedInfo.message}</p>}
        </div>
      )}
    </div>
  );
};

export default RegisterForm;
