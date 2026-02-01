import Card from "../../components/Card";

export default function StudentDashboard() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-semibold text-gray-800">
        Student Dashboard
      </h1>
      <p className="text-sm text-gray-500 mt-1">
        Your learning summary
      </p>

      <div className="grid grid-cols-3 gap-4 mt-6">
        <Card title="Enrolled Courses" value={4} />
        <Card title="Attendance %" value="92%" />
        <Card title="Upcoming Classes" value={2} />
      </div>
    </div>
  );
}