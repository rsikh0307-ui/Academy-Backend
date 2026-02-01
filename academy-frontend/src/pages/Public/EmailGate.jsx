import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./EmailGate.css";

const EmailGate = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  // 🔒 Check if email already submitted
  useEffect(() => {
    const savedEmail = localStorage.getItem("academy_email");
    if (savedEmail) {
      navigate("/home");
    }
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      alert("Please enter your email");
      return;
    }

    // Save email
    localStorage.setItem("academy_email", email);

    // Open full website
    navigate("/home");
  };

  return (
    <div className="email-gate-wrapper">
      <h1>Al Mustafa Online Academy</h1>
      <p className="email-gate-text">
        Enter your email to access our online academy
      </p>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">Continue</button>
      </form>
    </div>
  );
};

export default EmailGate;