import { useState } from "react";
import api from "../../api/axios";

export default function AdminLiveClasses() {
  const [classes, setClasses] = useState([]);
  const [form, setForm] = useState({
    course_id: "",
    title: "",
    start_time: "",
    duration_minutes: 60,
  });

  // 🔹 Event-driven fetch (NO useEffect)
  const fetchClasses = async () => {
    const res = await api.get("/admin/live-classes");
    setClasses(res.data);
  };

  const createClass = async () => {
    await api.post("/admin/live-classes", form);
    setForm({
      course_id: "",
      title: "",
      start_time: "",
      duration_minutes: 60,
    });
    fetchClasses();
  };

  const endClass = async (id) => {
    await api.put(`/admin/live-classes/${id}/end`);
    fetchClasses();
  };

  const cancelClass = async (id) => {
    const reason = prompt("Cancel reason?");
    if (!reason) return;
    await api.put(`/admin/live-classes/${id}/cancel`, { reason });
    fetchClasses();
  };

  const rescheduleClass = async (id) => {
    const newTime = prompt("Enter new start time (YYYY-MM-DD HH:mm:ss)");
    if (!newTime) return;
    await api.put(`/admin/live-classes/${id}/reschedule`, {
      start_time: newTime,
    });
    fetchClasses();
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Live Classes</h1>

      <button
        onClick={fetchClasses}
        className="mb-4 bg-gray-700 text-white px-4 py-2 rounded"
      >
        Load Classes
      </button>

      <div className="bg-white p-4 rounded shadow mb-6">
        <h2 className="font-semibold mb-2">Create Live Class</h2>

        <div className="grid grid-cols-4 gap-3">
          <input
            placeholder="Course ID"
            className="border p-2"
            value={form.course_id}
            onChange={(e) =>
              setForm({ ...form, course_id: e.target.value })
            }
          />
          <input
            placeholder="Title"
            className="border p-2"
            value={form.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
          />
          <input
            type="datetime-local"
            className="border p-2"
            value={form.start_time}
            onChange={(e) =>
              setForm({ ...form, start_time: e.target.value })
            }
          />
          <input
            type="number"
            className="border p-2"
            value={form.duration_minutes}
            onChange={(e) =>
              setForm({
                ...form,
                duration_minutes: Number(e.target.value),
              })
            }
          />
        </div>

        <button
          onClick={createClass}
          className="mt-3 bg-blue-600 text-white px-4 py-2 rounded"
        >
          Create Class
        </button>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Title</th>
              <th className="border p-2">Course</th>
              <th className="border p-2">Start</th>
              <th className="border p-2">Duration</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {classes.map((cls) => (
              <tr key={cls.id}>
                <td className="border p-2">{cls.title}</td>
                <td className="border p-2">{cls.course_name}</td>
                <td className="border p-2">{cls.start_time}</td>
                <td className="border p-2">{cls.duration_minutes} min</td>
                <td className="border p-2">{cls.status}</td>
                <td className="border p-2 space-x-2">
                  <button
                    onClick={() => rescheduleClass(cls.id)}
                    className="px-2 py-1 bg-yellow-500 text-white rounded"
                  >
                    Reschedule
                  </button>
                  <button
                    onClick={() => endClass(cls.id)}
                    className="px-2 py-1 bg-green-600 text-white rounded"
                  >
                    End
                  </button>
                  <button
                    onClick={() => cancelClass(cls.id)}
                    className="px-2 py-1 bg-red-600 text-white rounded"
                  >
                    Cancel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}