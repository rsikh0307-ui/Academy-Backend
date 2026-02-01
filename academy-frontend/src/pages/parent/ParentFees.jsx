import { useEffect, useState } from "react";
import api from "../services/api";
import toast from "react-hot-toast";

export default function ParentFees() {
  const [fees, setFees] = useState([]);

  useEffect(() => {
    api.get("/parent/fees")
      .then((res) => setFees(res.data))
      .catch(() => toast.error("Fees load nahi hui"));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Fee Details</h1>

      <table className="w-full bg-white shadow rounded">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3">Month</th>
            <th className="p-3">Amount</th>
            <th className="p-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {fees.length === 0 ? (
            <tr>
              <td colSpan="3" className="p-4 text-center text-gray-500">
                No fee records
              </td>
            </tr>
          ) : (
            fees.map((f, i) => (
              <tr key={i} className="border-t">
                <td className="p-3">{f.month}</td>
                <td className="p-3">Rs {f.amount}</td>
                <td
                  className={`p-3 font-semibold ${
                    f.status === "Paid"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {f.status}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}