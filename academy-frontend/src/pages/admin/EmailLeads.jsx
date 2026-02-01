import { useEffect, useState } from "react";
import api from "../../services/api";
import toast from "react-hot-toast";

export default function EmailLeads() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      setLoading(true);
      const res = await api.get("/admin/public-leads");
      setLeads(res.data);
    } catch {
      toast.error("Email leads load nahi ho sake");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">📧 Public Email Leads</h1>

      <div className="bg-white shadow rounded">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Source</th>
              <th className="p-3 text-left">Date</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="3" className="p-4 text-center">
                  Loading...
                </td>
              </tr>
            ) : leads.length === 0 ? (
              <tr>
                <td colSpan="3" className="p-4 text-center text-gray-500">
                  No leads found
                </td>
              </tr>
            ) : (
              leads.map((l) => (
                <tr key={l._id} className="border-t">
                  <td className="p-3">{l.email}</td>
                  <td className="p-3">{l.source}</td>
                  <td className="p-3">
                    {new Date(l.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}