import { useEffect, useState } from "react";
import api from "../services/api";
import toast from "react-hot-toast";

export default function StudentTimetable() {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    api.get("/student/timetable")
      .then((res) => setClasses(res.data))
      .catch(() => toast.error("Timetable load nahi hua"));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">My Timetable</h1>

      <table className="w-full bg-white shadow rounded">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 text-left">Subject</th>
            <th className="p-3 text-left">Time</th>
            <th className="p-3 text-left">Teacher</th>
          </tr>
        </thead>
        <tbody>
          {classes.length === 0 ? (
            <tr>
              <td colSpan="3" className="p-4 text-center text-gray-500">
                No classes
              </td>
            </tr>
          ) : (
            classes.map((c) => (
              <tr key={c.id} className="border-t">
                <td className="p-3">{c.subject}</td>
                <td className="p-3">{c.time}</td>
                <td className="p-3">{c.teacher}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}