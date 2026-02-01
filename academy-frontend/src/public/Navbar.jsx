import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO */}
        <div className="text-2xl font-bold text-orange-500">
          Al Mustafa Online Academy
        </div>

        {/* NAV LINKS */}
        <nav className="space-x-6 hidden md:block">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-orange-500 font-semibold"
                : "text-gray-700 hover:text-orange-500"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive
                ? "text-orange-500 font-semibold"
                : "text-gray-700 hover:text-orange-500"
            }
          >
            About
          </NavLink>

          <NavLink
            to="/courses"
            className={({ isActive }) =>
              isActive
                ? "text-orange-500 font-semibold"
                : "text-gray-700 hover:text-orange-500"
            }
          >
            Courses
          </NavLink>

          <NavLink
            to="/fees"
            className={({ isActive }) =>
              isActive
                ? "text-orange-500 font-semibold"
                : "text-gray-700 hover:text-orange-500"
            }
          >
            Fees
          </NavLink>

          <NavLink
            to="/free-trial"
            className={({ isActive }) =>
              isActive
                ? "text-orange-500 font-semibold"
                : "text-gray-700 hover:text-orange-500"
            }
          >
            Free Trial
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive
                ? "text-orange-500 font-semibold"
                : "text-gray-700 hover:text-orange-500"
            }
          >
            Contact
          </NavLink>
        </nav>

        {/* CTA */}
        <a
          href="/login"
          className="bg-orange-500 text-white px-5 py-2 rounded-full hover:bg-orange-600 transition"
        >
          Login
        </a>
      </div>
    </header>
  );
}