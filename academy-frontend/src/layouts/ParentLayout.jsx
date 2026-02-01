import { Outlet } from "react-router-dom";

export default function ParentLayout() {
  return (
    <div className="page">
      <Outlet />
    </div>
  );
}