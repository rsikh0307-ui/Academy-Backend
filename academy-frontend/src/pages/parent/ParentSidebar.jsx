import { NavLink } from "react-router-dom";

export default function ParentSidebar() {
  const linkClass = ({ isActive }) =>
    `block px-4 py-2 rounded ${
      isActive
        ? "bg-purple-600 text-white"
        : "text-gray-700 hover:bg-gray-200"
    }`;

  return (
    <aside className="w-64 bg-white shadow min-h-screen p-4">
      <h2 className="text-xl font-bold mb-6">👨‍👩‍👧 Parent</h2>

      <nav className="space-y-2">
        <NavLink to="/parent/dashboard" className={linkClass}>
          📊 Dashboard
        </NavLink>

        <NavLink to="/parent/attendance" className={linkClass}>
          ✅ Attendance
        </NavLink>

        <NavLink to="/parent/fees" className={linkClass}>
          💰 Fees
        </NavLink>
      </nav>
    </aside>
  );
}