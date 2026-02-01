import { useEffect, useState } from "react";
import api from "../services/api";
import toast from "react-hot-toast";

export default function StudentLiveClass() {
  const [liveClass, setLiveClass] = useState(null);

  useEffect(() => {
    api.get("/student/live-class")
      .then((res) => setLiveClass(res.data))
      .catch(() => toast.error("Live class nahi mili"));
  }, []);

  if (!liveClass) {
    return (
      <div className="p-6 text-gray-500">
        No live class right now
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Live Class</h1>

      <div className="bg-white p-6 rounded shadow">
        <p className="mb-2"><b>Subject:</b> {liveClass.subject}</p>
        <p className="mb-4"><b>Teacher:</b> {liveClass.teacher}</p>

        <a
          href={liveClass.joinUrl}
          target="_blank"
          className="bg-green-600 text-white px-6 py-2 rounded"
        >
          Join Class
        </a>
      </div>
    </div>
  );
}