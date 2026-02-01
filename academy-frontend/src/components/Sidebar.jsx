import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen p-4">
      <h2 className="text-xl font-bold mb-6 text-orange-400">
        Admin Panel
      </h2>

      <ul className="space-y-2">
        <li>
          <NavLink
            to="/admin"
            end
            className={({ isActive }) =>
              `block px-3 py-2 rounded ${
                isActive ? "bg-gray-800 text-orange-400" : "hover:bg-gray-800"
              }`
            }
          >
             Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/admin/free-trials"
            className={({ isActive }) =>
              `block px-3 py-2 rounded ${
                isActive ? "bg-gray-800 text-orange-400" : "hover:bg-gray-800"
              }`
            }
          >
             Free Trial Requests
          </NavLink>
        </li>

        <li className="pt-4 border-t border-gray-700">
          <a
            href="/login"
            className="block px-3 py-2 rounded hover:bg-red-600 text-red-400"
          >
             Logout
          </a>
        </li>
      </ul>
    </div>
  );
}