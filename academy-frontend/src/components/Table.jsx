export default function Table({ columns, data }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm">
      <table className="w-full">
        <thead className="bg-orange-50">
          <tr>
            {columns.map((col) => (
              <th
                key={col}
                className="p-3 text-left text-gray-700 font-semibold"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="p-4 text-center text-gray-500"
              >
                No data found
              </td>
            </tr>
          ) : (
            data.map((row, i) => (
              <tr key={i} className="border-t hover:bg-orange-50">
                {Object.values(row).map((val, j) => (
                  <td key={j} className="p-3">
                    {val}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}