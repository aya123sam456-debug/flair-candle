import "../styles/NavBar.css";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";
import { useState } from "react";
import ReorderIcon from "@mui/icons-material/Reorder";

function NavBar() {
  const [openLinks, setOpenLinks] = useState(false);
  const toggleNavBar = () => {
    setOpenLinks(!openLinks);
  };

  return (
    <>
      <div className="navbar">
        <div className="leftSide" id={openLinks ? "open" : "close"}>
          <Link to="/">
            <img src={logo} alt="not found" />
          </Link>

          <div className="hiddenLinks">
            <Link to="/"> Home </Link>
            <Link to="/Candle"> Candles </Link>
            <Link to="/Scents"> Scents</Link>
            <Link to="/Course"> Courses </Link>
            <Link to="/Register"> Register </Link>
            <Link to="/Tips"> Tips</Link>
            <Link to="/Cart"> MYCart</Link>

            {/* ✅ NEW */}
            <Link to="/Admin"> Admin</Link>
          </div>
        </div>

        <div className="rightSide">
          <Link to="/"> Home </Link>
          <Link to="/Candle"> Candles </Link>
          <Link to="/Scents"> Scents</Link>
          <Link to="/Course"> Courses </Link>
          <Link to="/Register"> Register </Link>
          <Link to="/Tips"> Tips</Link>
          <Link to="/Cart"> MYCart</Link>

          {/* ✅ NEW */}
          <Link to="/Admin"> Admin</Link>

          <button onClick={toggleNavBar}>
            <ReorderIcon />
          </button>
        </div>
      </div>
    </>
  );
}
export default NavBar;
