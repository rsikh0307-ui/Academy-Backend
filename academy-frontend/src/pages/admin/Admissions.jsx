import React, { useEffect, useState } from "react";

const Admissions = () => {
  const [admissions, setAdmissions] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/admissions")
      .then((res) => res.json())
      .then((data) => setAdmissions(data));
  }, []);

  const updateStatus = async (id, status) => {
    await fetch(`http://localhost:5000/api/admissions/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    setAdmissions((prev) =>
      prev.map((a) =>
        a._id === id ? { ...a, status } : a
      )
    );
  };

  return (
    <div style={{ padding: 40 }}>
      <h2 style={{ color: "#1e7f4f" }}>Admissions</h2>

      <table width="100%" cellPadding="10">
        <thead>
          <tr style={{ background: "#f4f8f5" }}>
            <th>Student</th>
            <th>Course</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {admissions.map((a) => (
            <tr key={a._id}>
              <td>{a.studentName}</td>
              <td>{a.course}</td>
              <td>{a.status || "Pending"}</td>
              <td>
                <button onClick={() => updateStatus(a._id, "Approved")}>
                  Approve
                </button>
                <button
                  onClick={() => updateStatus(a._id, "Rejected")}
                  style={{ marginLeft: 10 }}
                >
                  Reject
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Admissions;