import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // TEMP (later backend auth)
    if (email === "admin@almustafa.com" && password === "admin123") {
      localStorage.setItem("admin_auth", "true");
      navigate("/admin/admissions");
    } else {
      alert("Invalid admin credentials");
    }
  };

  return (
    <div style={{ padding: 60, maxWidth: 400, margin: "auto" }}>
      <h2 style={{ color: "#1e7f4f", marginBottom: 20 }}>Admin Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Admin Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", padding: 12, marginBottom: 15 }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: 12, marginBottom: 15 }}
        />

        <button
          style={{
            width: "100%",
            padding: 12,
            background: "#1e7f4f",
            color: "#fff",
            border: "none",
          }}
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;