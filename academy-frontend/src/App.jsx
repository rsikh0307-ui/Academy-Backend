import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

/* ===== PUBLIC ===== */
import EmailGate from "./pages/Public/EmailGate";
import Home from "./pages/Public/Home";
import About from "./pages/Public/About";
import Admission from "./pages/Public/Admission";
import AdmissionSuccess from "./pages/Public/AdmissionSuccess";
import Success from "./pages/Public/Success";
import Auth from "./pages/Public/Auth"; // ✅ FIXED PATH

/* ===== ADMIN ===== */
import AdminLogin from "./pages/admin/Login";
import Admissions from "./pages/admin/Admissions";

/* ===== PROTECTION ===== */
import ProtectedRoute from "./components/ProtectedRoute";
import AdminProtectedRoute from "./components/AdminProtectedRoute";

const App = () => {
  return (
    <Router>
      <Routes>
        {/* EMAIL GATE */}
        <Route path="/" element={<EmailGate />} />

        {/* PUBLIC (EMAIL PROTECTED) */}
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/about"
          element={
            <ProtectedRoute>
              <About />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admission"
          element={
            <ProtectedRoute>
              <Admission />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admission-success"
          element={
            <ProtectedRoute>
              <AdmissionSuccess />
            </ProtectedRoute>
          }
        />

        <Route
          path="/success"
          element={
            <ProtectedRoute>
              <Success />
            </ProtectedRoute>
          }
        />

        {/* AUTH */}
        <Route path="/login" element={<Auth />} />

        {/* ADMIN */}
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route
          path="/admin/admissions"
          element={
            <AdminProtectedRoute>
              <Admissions />
            </AdminProtectedRoute>
          }
        />

        {/* FALLBACK */}
        <Route
          path="*"
          element={<div style={{ padding: 40 }}>Page Not Found</div>}
        />
      </Routes>
    </Router>
  );
};

export default App;