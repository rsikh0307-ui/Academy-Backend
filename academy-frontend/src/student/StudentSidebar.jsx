import { NavLink } from "react-router-dom";

export default function StudentSidebar() {
  const linkClass = ({ isActive }) =>
    `block px-4 py-2 rounded ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-gray-700 hover:bg-gray-200"
    }`;

  return (
    <aside className="w-64 bg-white shadow min-h-screen p-4">
      <h2 className="text-xl font-bold mb-6">🎒 Student</h2>

      <nav className="space-y-2">
        <NavLink to="/student/dashboard" className={linkClass}>
          📊 Dashboard
        </NavLink>

        <NavLink to="/student/timetable" className={linkClass}>
          🗓 Timetable
        </NavLink>

        <NavLink to="/student/attendance" className={linkClass}>
          ✅ Attendance
        </NavLink>

        <NavLink to="/student/live-class" className={linkClass}>
          🎥 Live Class
        </NavLink>
      </nav>
    </aside>
  );
}