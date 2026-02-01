import { useEffect, useState } from "react";
import api from "../api/axios";

export default function NotificationBell() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    api.get("/notifications/unread-count")
      .then(res => setCount(res.data.unread));
  }, []);

  return (
    <div>
      🔔 {count > 0 && <span>{count}</span>}
    </div>
  );
}