import { useEffect, useState } from "react";
import api from "../services/api";
import toast from "react-hot-toast";

export default function AttendanceList() {
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get("/teacher/classes")
      .then((res) => setClasses(res.data))
      .catch(() => toast.error("Classes load nahi ho saki"));
  }, []);

  const fetchStudents = async () => {
    if (!selectedClass || !date) {
      toast.error("Class aur date select karo");
      return;
    }

    try {
      setLoading(true);
      const res = await api.get("/attendance", {
        params: { classId: selectedClass, date },
      });
      setStudents(res.data);
    } catch {
      toast.error("Attendance load nahi hui");
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Attendance List</h1>

      <div className="flex gap-4 mb-6">
        <select
          className="border p-2 rounded"
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
        >
          <option value="">Select Class</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>

        <input
          type="date"
          className="border p-2 rounded"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <button
          onClick={fetchStudents}
          className="bg-blue-600 text-white px-4 rounded"
        >
          {loading ? "Loading..." : "Load"}
        </button>
      </div>

      <table className="w-full bg-white shadow rounded">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 text-left">Student</th>
            <th className="p-3 text-left">Status</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="2" className="p-4 text-center text-gray-500">
                No data
              </td>
            </tr>
          ) : (
            students.map((s) => (
              <tr key={s.id} className="border-t">
                <td className="p-3">{s.name}</td>
                <td className={`p-3 font-semibold ${
                  s.status === "Present" ? "text-green-600" : "text-red-600"
                }`}>
                  {s.status}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}