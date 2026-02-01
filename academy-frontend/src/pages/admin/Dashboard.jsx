import Card from "../../components/Card";
import NotificationBell from "../../components/NotificationBell";

export default function AdminDashboard() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            Admin Dashboard
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Overview & quick actions
          </p>
        </div>
        <NotificationBell />
      </div>

      <div className="grid grid-cols-4 gap-4 mt-6">
        <Card title="Students" value={120} />
        <Card title="Teachers" value={15} />
        <Card title="Courses" value={8} />
        <Card title="Live Classes" value={3} />
      </div>
    </div>
  );
}