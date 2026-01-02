import "../styles/About.css";
import candleImg from "../assets/home.PNG"; 

function About() {
  return (
    <div className="home-container">

      {/* Hero  */}
      <div className="hero-section text-center py-5 bg-light">
        <img 
          src={candleImg} 
          alt="Flair Candles" 
          className="img-fluid rounded mb-4 hero-image"
        />
        <h1 className="brand-title display-3 fw-bold">Flair Candle</h1>
        <p className="lead text-muted mx-auto w-75">
          Experience the art of candle making with <strong>Flair Candle</strong>
          . Each candle is handcrafted to bring warmth, elegance, and a soothing ambiance to your space.
        </p>
      </div>

      {/* intro  */}
      <div className="intro-section container py-5 text-center">
        <h2 className="fw-bold mb-3">Our Promise</h2>
        <p className="intro-text fs-5 mx-auto w-75">
          At Flair Candle, we believe a candle should do more than just light a room — it should uplift your senses, calm your mind, and add a touch of beauty to every moment. We use only the finest organic wax, natural fragrances, and soft nude colors to craft candles that feel as good as they look.
        </p>
      </div>

      {/* Why Candles */}
      <div className="why-section container py-5">
        <h2 className="text-center mb-5 fw-bold">Why Choose Our Candles?</h2>
        <div className="row justify-content-center g-4">
          <div className="col-md-6 col-lg-4">
            <div className="card shadow-sm p-4 h-100 text-center candle-card">
              <h5 className="card-title">100% Organic Wax</h5>
              <p className="card-text">Eco-friendly, safe, and sustainable for your home.</p>
            </div>
          </div>
          <div className="col-md-6 col-lg-4">
            <div className="card shadow-sm p-4 h-100 text-center candle-card">
              <h5 className="card-title">Natural Scents</h5>
              <p className="card-text">Long-lasting fragrances that delight your senses.</p>
            </div>
          </div>
          <div className="col-md-6 col-lg-4">
            <div className="card shadow-sm p-4 h-100 text-center candle-card">
              <h5 className="card-title">Soft Nude Colors</h5>
              <p className="card-text">Elegant shades that match any décor.</p>
            </div>
          </div>
          <div className="col-md-6 col-lg-4">
            <div className="card shadow-sm p-4 h-100 text-center candle-card">
              <h5 className="card-title">Elevate Your Mood</h5>
              <p className="card-text">Designed to create a relaxing and joyful atmosphere.</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

export default About;
