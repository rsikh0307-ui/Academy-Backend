import { useEffect, useState } from "react"
import EmailGate from "../pages/Public/EmailGate"

export default function PublicLayout({ children }) {
  const [allowed, setAllowed] = useState(false)

  useEffect(() => {
    const email = localStorage.getItem("public_email")
    if (email) setAllowed(true)
  }, [])

  if (!allowed) {
    return <EmailGate onSuccess={() => setAllowed(true)} />
  }

  return <>{children}</>
}