
import "../styles/Course.css";
import { Link } from "react-router-dom";
import courseImg from "../assets/home.PNG"; 

const Course = () => {
  return (
    <div className="course container py-5 text-center">

      {/* COURSE IMAGE */}
      <img 
        src={courseImg} 
        alt="Candle Course"
        className="course-image img-fluid mb-4"
      />

      <h1 className="fw-bold mb-4">Candle Making Online Course</h1>

      <p className="course-text mx-auto w-75 mb-4">
        Learn the art of candle making from scratch!  
        With our online course, you'll master scents, wax blending,
        color matching, and producing aesthetic, high-quality candles.
      </p>

      <p className="why-text mx-auto w-75 mb-4">
        Why choose this course?  
        Because creating your own candle is not just a craft—it's therapy,
        creativity, and a skill you can turn into a business.
      </p>

      <Link to="/Register" className="btn register-btn">
        Register Now
      </Link>
    </div>
  );
};

export default Course;


