import { Outlet, Link } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div className="min-h-screen flex">
      {/* SIDEBAR */}
      <aside className="w-64 bg-[#0B3A2E] text-white p-6">
        <h2 className="text-xl font-bold text-[#C9A24D] mb-6">
          Admin Panel
        </h2>

        <nav className="space-y-3">
          <Link
            to="/admin/admissions"
            className="block px-4 py-2 rounded-lg hover:bg-[#123F34]"
          >
            Admissions
          </Link>
        </nav>
      </aside>

      {/* CONTENT */}
      <main className="flex-1 bg-[#F6F2EA] p-8">
        <Outlet />
      </main>
    </div>
  );
}