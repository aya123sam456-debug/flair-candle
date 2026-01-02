import "../styles/Tips.css";

const Tip = ({ title, text, icon }) => {
  return (
    <div className="TipCard">
      <span className="TipTcon">{icon}</span>
      <h4>{title}</h4>
      <p>{text}</p>
    </div>
  );
};

export default Tip;
