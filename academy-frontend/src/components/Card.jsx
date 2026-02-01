export default function Card({ title, value }) {
  return (
    <div className="bg-white border rounded-lg p-5 shadow-sm">
      <p className="text-sm text-gray-500 mb-1">
        {title}
      </p>
      <p className="text-2xl font-semibold">
        {value}
      </p>
    </div>
  );
}