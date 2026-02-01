import api from "../api/axios";
import { useState } from "react";

export default function AdmissionForm() {
  const [form, setForm] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = async (e) => {
    e.preventDefault();
    try {
      await api.post("/api/admissions", form);
      alert("Admission submitted successfully");
    } catch (err) {
      alert("Submission failed");
    }
  };

  return (
    <form onSubmit={submitForm}>
      <input name="studentName" onChange={handleChange} />
      <button type="submit">Submit</button>
    </form>
  );
}