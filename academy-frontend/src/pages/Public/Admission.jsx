import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import "./Admission.css";

const Admission = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    studentName: "",
    age: "",
    parentName: "",
    phone: "",
    email: "",
    course: "",
    time: "",
    notes: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/admissions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error("Admission failed");
      }

      // ✅ SUCCESS → redirect
      navigate("/admission-success");
    } catch (error) {
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <>
      <Navbar />

      <div className="admission-page">
        <div className="admission-container">
          <h1 className="admission-title">Online Admission Form</h1>
          <p className="admission-subtitle">
            Please fill in the form carefully. Our team will contact you after review.
          </p>

          <form className="admission-form" onSubmit={handleSubmit}>
            {/* STUDENT */}
            <div className="form-group">
              <label>Student Full Name</label>
              <input
                type="text"
                name="studentName"
                value={formData.studentName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Student Age</label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                required
              />
            </div>

            {/* PARENT */}
            <div className="form-group">
              <label>Parent / Guardian Name</label>
              <input
                type="text"
                name="parentName"
                value={formData.parentName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Contact Number (WhatsApp)</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            {/* EMAIL */}
            <div className="form-group form-full">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* COURSE */}
            <div className="form-group">
              <label>Course Interested In</label>
              <select
                name="course"
                value={formData.course}
                onChange={handleChange}
                required
              >
                <option value="">Select course</option>
                <option>Quran with Tajweed</option>
                <option>Hifz Program</option>
                <option>Islamic Studies</option>
                <option>Arabic Language</option>
              </select>
            </div>

            <div className="form-group">
              <label>Preferred Class Time</label>
              <select
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
              >
                <option value="">Select time</option>
                <option>Morning</option>
                <option>Afternoon</option>
                <option>Evening</option>
              </select>
            </div>

            {/* NOTES */}
            <div className="form-group form-full">
              <label>Additional Notes (Optional)</label>
              <textarea
                name="notes"
                rows="4"
                value={formData.notes}
                onChange={handleChange}
              ></textarea>
            </div>

            {/* SUBMIT */}
            <button type="submit" className="submit-btn">
              Submit Admission
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Admission;