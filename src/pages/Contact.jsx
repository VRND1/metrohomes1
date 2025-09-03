import React from "react";
import "./Contact.css";
import contactImg from "../assets/contact.jpg";

const ContactPage = () => {
  return (
    <div className="page-container">
      <img src={contactImg} alt="Contact Us" className="page-image" />
      <h1>Contact Us</h1>
      <p>We would love to hear from you. Reach out today!</p>
    </div>
  );
};

export default ContactPage;
