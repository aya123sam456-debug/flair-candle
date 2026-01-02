import RegisterForm from "../components/RegisterForm";
import "../styles/Register.css";

const Register = () => {
  return (
    <div className="register-page container py-5">
      <h1 className="text-center fw-bold mb-4">Register For The Candle Making Course</h1>

      <p className="text-center mb-4 register-info">
        Fill out the form below to sign up for our online candle-making course.  
        We will contact you with full details shortly.
      </p>

      <RegisterForm />
    </div>
  );
};

export default Register;
