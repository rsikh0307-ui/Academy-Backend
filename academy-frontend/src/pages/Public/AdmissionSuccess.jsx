import React from "react";
import Navbar from "../../components/Navbar";

const AdmissionSuccess = () => {
  return (
    <>
      <Navbar />

      <div
        style={{
          minHeight: "calc(100vh - 60px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f4f8f5",
        }}
      >
        <div
          style={{
            background: "#ffffff",
            padding: "50px",
            maxWidth: "500px",
            textAlign: "center",
            borderTop: "5px solid #1e7f4f",
            borderRadius: "6px",
          }}
        >
          <h1 style={{ color: "#1e7f4f", marginBottom: 15 }}>
            Admission Submitted Successfully
          </h1>

          <p style={{ color: "#555", fontSize: 15 }}>
            Thank you for applying to Al Mustafa Online Academy.
            Our team will review your application and contact you shortly.
          </p>

          <p style={{ marginTop: 20, fontSize: 14 }}>
            JazakAllahu Khair 🌙
          </p>
        </div>
      </div>
    </>
  );
};

export default AdmissionSuccess;