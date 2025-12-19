import { Link } from "react-router-dom";
import "../Styles/Contact.css";

function ContactSection() {
  return (
    <section className="home-contact">
      <h2>Contact Us</h2>

      <p>
        Need help or have questions?  
        Reach out to us anytime.
      </p>

      <p><strong>Email:</strong> support@studypartner.com</p>
      <p><strong>Phone:</strong> +91 98765 43210</p>

    
    </section>
  );
}

export default ContactSection;
