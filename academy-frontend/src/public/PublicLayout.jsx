import { Outlet } from "react-router-dom";
import EmailGate from "./EmailGate";

export default function PublicLayout() {
  const verified = localStorage.getItem("email_verified");

  if (!verified) {
    return <EmailGate />;
  }

  return <Outlet />;
}