import React from "react";
import Navbar from "../../components/Navbar";
import "./Home.css";

const Home = () => {
  return (
    <>
      {/* NAVBAR */}
      <Navbar />

      {/* MAIN CONTENT */}
      <div className="home-wrapper">
        {/* LEFT SIDE - INTRO */}
        <div className="home-left">
          <h1>Al Mustafa Online Academy</h1>

          <p className="home-intro">
            Al Mustafa Online Academy provides authentic Islamic education
            through structured online courses guided by qualified teachers.
          </p>

          <ul className="home-features">
            <li>📖 Quran with Tajweed</li>
            <li>🕌 Islamic Studies</li>
            <li>📚 Arabic Language</li>
            <li>🌍 Online Classes Worldwide</li>
          </ul>
        </div>

        {/* RIGHT SIDE - LOGIN */}
        <div className="home-right">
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
    </>
  );
};

export default Home;