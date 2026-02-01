export default function StudentTimetable() {
  return (
    <div className="card">
      <h1 className="page-title">Class Timetable</h1>

      <table>
        <thead>
          <tr>
            <th>Day</th>
            <th>Subject</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Monday</td>
            <td>Hifz</td>
            <td>6:00 – 7:00 AM</td>
          </tr>
          <tr>
            <td>Wednesday</td>
            <td>Tajweed</td>
            <td>6:00 – 7:00 AM</td>
          </tr>
          <tr>
            <td>Friday</td>
            <td>Revision</td>
            <td>6:00 – 7:00 AM</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}