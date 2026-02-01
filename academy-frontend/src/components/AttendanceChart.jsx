import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#16a34a", "#dc2626"];

export default function AttendanceChart({ present, absent }) {
  const data = [
    { name: "Present", value: present },
    { name: "Absent", value: absent },
  ];

  return (
    <div className="bg-white p-6 rounded shadow">
      <h3 className="font-semibold mb-4">Attendance Overview</h3>

      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={data}
            innerRadius={60}
            outerRadius={90}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}