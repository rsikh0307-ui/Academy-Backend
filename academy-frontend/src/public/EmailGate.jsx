import { useState } from "react";

export default function EmailGate() {
  const [email, setEmail] = useState("");

  const submitEmail = (e) => {
    e.preventDefault();

    if (!email) {
      alert("Please enter email");
      return;
    }

    // ✅ Save email locally (optional)
    localStorage.setItem("public_email", email);

    // 🔑 Unlock public site
    localStorage.setItem("email_verified", "true");

    // 🔄 Force reload
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFF7ED]">
      <form
        onSubmit={submitEmail}
        className="bg-white p-8 rounded-xl shadow w-[360px]"
      >
        <h2 className="text-xl font-bold mb-2">
          Enter Email to Continue
        </h2>

        <p className="text-gray-600 text-sm mb-4">
          Access Al Mustafa Online Academy
        </p>

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border w-full p-2 rounded mb-4"
          required
        />

        <button
          type="submit"
          className="bg-[#F97316] text-white w-full py-2 rounded-lg"
        >
          Continue
        </button>
      </form>
    </div>
  );
}