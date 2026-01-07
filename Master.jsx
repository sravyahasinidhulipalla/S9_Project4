import { Link, Outlet } from "react-router-dom";
import "./styles.css";

function Master() {
  return (
    <>
      <div className="head">
        <Link to="/" state={{ course: "CSE" }}>Main</Link>
        <Link to="/home" state={{ course: "CSE" }}>Home</Link>
        <Link to="/about" state={{ course: "CSE" }}>About</Link>
        <Link to="/contact" state={{ course: "CSE" }}>Contact</Link>
      </div>

      <Outlet />
    </>
  );
}

export default Master;
