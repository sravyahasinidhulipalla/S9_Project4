import { useLocation } from "react-router-dom";

function About() {
  const location = useLocation();

  return (
    <div className="page">
      <h1>This is the About page!!!</h1>
      <p>I belongs to {location.state?.course}</p>
    </div>
  );
}

export default About;
