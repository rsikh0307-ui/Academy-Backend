import Sidebar from "../components/Sidebar";

export default function TeacherLayout({ children }) {
  return (
    <div className="flex">
      <Sidebar role="teacher" />
      <div className="flex-1 bg-gray-100 min-h-screen">
        {children}
      </div>
    </div>
  );
}