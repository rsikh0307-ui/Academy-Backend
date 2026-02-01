import { NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `block px-4 py-2 rounded-lg font-medium transition ${
    isActive
      ? "bg-[#F97316] text-white"
      : "text-gray-700 hover:bg-orange-100"
  }`;

export default function StudentSidebar() {
  return (
    <aside className="w-64 bg-white shadow p-4 min-h-screen">
      <h2 className="text-xl font-bold mb-6">
        🎒 Student Panel
      </h2>

      <nav className="space-y-2">
        <NavLink to="/student" end className={linkClass}>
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