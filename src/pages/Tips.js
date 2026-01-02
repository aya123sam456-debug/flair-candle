import Tip from "../components/Tip";
import "../styles/Tips.css";

const Tips = () => {
  const tips = [
    { title: "Rotate Your Candle", text:"Rotate it every 20 minutes for even melting.", icon:"🕯️" },
    { title:"Trim The Wick", text:"Trim it to 5mm before each use for clean burning.", icon:"✂️" },
    { title:"How To Extinguish", text:"Use a candle snuffer instead of blowing.", icon:"💨" },
    { title:"Candle Care", text:"Store in a cool dry place away from sunlight.", icon:"🌤️" }
  ];

  return (
    <div className="tips-page container py-5">
      <h1 className="text-center mb-5 fw-bold">Candle Care Tips</h1>

      <div className="row g-4 justify-content-center">
        {tips.map((t, i) => (
          <div className="col-md-6 col-lg-4" key={i}>
            <Tip {...t} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tips;
