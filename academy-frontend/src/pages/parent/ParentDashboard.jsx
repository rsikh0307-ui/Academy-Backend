import Card from "../../components/Card";

export default function ParentDashboard() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-semibold text-gray-800">
        Parent Dashboard
      </h1>
      <p className="text-sm text-gray-500 mt-1">
        Child performance overview
      </p>

      <div className="grid grid-cols-3 gap-4 mt-6">
        <Card title="Attendance" value="95%" />
        <Card title="Fee Status" value="Paid" />
        <Card title="Live Classes" value={1} />
      </div>
    </div>
  );
}