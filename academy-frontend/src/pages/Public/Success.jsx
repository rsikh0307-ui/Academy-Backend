import React from "react";
import Navbar from "../../components/Navbar";

const Success = () => {
  return (
    <>
      <Navbar />

      <div style={{ padding: "60px", textAlign: "center" }}>
        <h1 style={{ color: "#1e7f4f" }}>Success</h1>
        <p>Your request has been completed successfully.</p>
      </div>
    </>
  );
};

export default Success;