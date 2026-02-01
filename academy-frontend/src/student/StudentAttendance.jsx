import { useEffect, useState } from "react";
import api from "../services/api";
import toast from "react-hot-toast";

export default function StudentAttendance() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    api.get("/student/attendance")
      .then((res) => setRecords(res.data))
      .catch(() => toast.error("Attendance load nahi hui"));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">My Attendance</h1>

      <table className="w-full bg-white shadow rounded">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3">Date</th>
            <th className="p-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {records.length === 0 ? (
            <tr>
              <td colSpan="2" className="p-4 text-center text-gray-500">
                No records
              </td>
            </tr>
          ) : (
            records.map((r, i) => (
              <tr key={i} className="border-t">
                <td className="p-3">{r.date}</td>
                <td
                  className={`p-3 font-semibold ${
                    r.status === "Present"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {r.status}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}