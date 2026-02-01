export default function StudentAttendance() {
  return (
    <div className="card">
      <h1 className="page-title">Attendance</h1>

      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>01-Aug-2026</td>
            <td>Present</td>
          </tr>
          <tr>
            <td>03-Aug-2026</td>
            <td>Present</td>
          </tr>
          <tr>
            <td>05-Aug-2026</td>
            <td>Absent</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}