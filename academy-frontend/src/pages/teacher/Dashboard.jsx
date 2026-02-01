import NotificationBell from "../../components/NotificationBell";
import DashboardStats from "../../teacher/DashboardStats";

export default function TeacherDashboard() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            Teacher Dashboard
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Today overview
          </p>
        </div>
        <NotificationBell />
      </div>

      <div className="mt-6">
        <DashboardStats />
      </div>

      <div className="bg-white border rounded-lg p-4 mt-6 shadow-sm">
        <h2 className="font-semibold mb-2">
          Today's Classes
        </h2>
        <p className="text-gray-500">
          No classes scheduled for today.
        </p>
      </div>
    </div>
  );
}