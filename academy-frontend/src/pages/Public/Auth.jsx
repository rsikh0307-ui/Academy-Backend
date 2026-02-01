import React from "react";
import "./Auth.css";

const Auth = () => {
  return (
    <div className="auth-wrapper">
      {/* LEFT SIDE - INTRO */}
      <div className="auth-left">
        <h1>Welcome to Al Mustafa Online Academy</h1>
        <p className="tagline">
          Providing authentic Islamic education with qualified teachers,
          structured courses, and a spiritually uplifting environment.
        </p>

        <ul className="features">
          <li>📖 Quran with Tajweed</li>
          <li>🕌 Islamic Studies</li>
          <li>🧠 Experienced & Certified Teachers</li>
          <li>🌍 Online Classes Worldwide</li>
        </ul>
      </div>

      {/* RIGHT SIDE - LOGIN */}
      <div className="auth-right">
        <h2>Login</h2>

        <button className="google-btn">
          Continue with Google
        </button>

        <div className="divider">OR</div>

        <input type="email" placeholder="Email address" />
        <input type="password" placeholder="Password" />

        <button className="login-btn">
          Login
        </button>
      </div>
    </div>
  );
};

export default Auth;