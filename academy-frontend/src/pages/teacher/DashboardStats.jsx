export default function DashboardStats() {
  const stats = {
    todayClasses: 4,
    marked: 2,
    pending: 2,
  };

  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="bg-white border p-4 rounded shadow-sm text-center">
        <p className="text-sm text-gray-500">
          Today's Classes
        </p>
        <p className="text-2xl font-bold">
          {stats.todayClasses}
        </p>
      </div>

      <div className="bg-white border p-4 rounded shadow-sm text-center">
        <p className="text-sm text-gray-500">
          Marked
        </p>
        <p className="text-2xl font-bold text-green-600">
          {stats.marked}
        </p>
      </div>

      <div className="bg-white border p-4 rounded shadow-sm text-center">
        <p className="text-sm text-gray-500">
          Pending
        </p>
        <p className="text-2xl font-bold text-red-600">
          {stats.pending}
        </p>
      </div>
    </div>
  );
}