import { useEffect, useState } from "react";
import api from "../../services/api";

export default function FreeTrials() {
  const [trials, setTrials] = useState([]);

  useEffect(() => {
    api.get("/admin/free-trials").then((res) => {
      setTrials(res.data);
    });
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">
        Free Trial Requests
      </h1>

      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">WhatsApp</th>
              <th className="p-3">Course</th>
              <th className="p-3">Date</th>
            </tr>
          </thead>

          <tbody>
            {trials.map((t) => (
              <tr key={t._id} className="border-t">
                <td className="p-3">{t.name}</td>
                <td className="p-3">{t.email}</td>
                <td className="p-3">{t.whatsapp}</td>
                <td className="p-3">{t.course}</td>
                <td className="p-3">
                  {new Date(t.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}

            {trials.length === 0 && (
              <tr>
                <td colSpan="5" className="p-4 text-center text-gray-500">
                  No free trial requests found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}