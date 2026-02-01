import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("academy_email");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <h3 className="logo">Al Mustafa Academy</h3>

      <ul className="nav-links">
        <li>
          <NavLink to="/home" className={({ isActive }) => isActive ? "active" : ""}>
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/admission" className={({ isActive }) => isActive ? "active" : ""}>
            Admission
          </NavLink>
        </li>

        <li>
          <NavLink to="/login" className={({ isActive }) => isActive ? "active" : ""}>
            Login
          </NavLink>
        </li>

        <li>
          <button onClick={handleLogout} className="logout-btn">
            Exit
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;