import { useLocation } from "react-router-dom";
import "./Contact.css";

function Contact() {
  const location = useLocation();

  return (
    <div className="contact-page">
      <div className="contact-card">
        <img src="/Mypic.jpeg" alt="Profile" className="profile-pic" />

        <h1>Contact Me</h1>
        <p>I belongs to {location.state?.course}</p>

        <p><strong>Name:</strong> Sravya</p>
        <p><strong>ID:</strong> 21XYZ1234</p>
        <p><strong>Address:</strong> Andhra Pradesh, India</p>
        <p><strong>Email:</strong> sravya@email.com</p>
        <p><strong>Phone:</strong> +91 98765 43210</p>
      </div>
    </div>
  );
}

export default Contact;
