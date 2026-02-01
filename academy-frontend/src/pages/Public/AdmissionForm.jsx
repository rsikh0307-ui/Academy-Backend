import { useState } from "react";

const COURSES = [
  { name: "Tafseer-e-Quran (Selected Surahs)", fee: 28 },
  { name: "Quran Nazra", fee: 20 },
  { name: "Hifz Program", fee: 35 }
];

export default function AdmissionForm() {
  const [form, setForm] = useState({
    studentName: "",
    email: "",
    whatsapp: "",
    parentName: "",
    parentPhone: "",
    course: "",
    fee: "",
    voucher: "",
    agree: false
  });

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleCourse = e => {
    const c = COURSES.find(x => x.name === e.target.value);
    if (!c) return;
    setForm({
      ...form,
      course: c.name,
      fee: c.fee,
      voucher: "VCHR-" + Math.floor(100000 + Math.random() * 900000)
    });
  };

  return (
    <div className="min-h-screen flex justify-center pt-12 px-4">
      <div className="card w-full max-w-3xl">

        <h1 className="text-3xl font-bold text-center mb-2">
          Start Your Quran Journey
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Fields marked * are required
        </p>

        <div className="space-y-4">
          <input className="input" name="studentName" placeholder="Student Name *" onChange={handleChange} required />
          <input className="input" name="email" placeholder="Email *" onChange={handleChange} required />
          <input className="input" name="whatsapp" placeholder="WhatsApp Number *" onChange={handleChange} required />
          <input className="input" name="parentName" placeholder="Parent Name *" onChange={handleChange} required />
          <input className="input" name="parentPhone" placeholder="Parent Phone *" onChange={handleChange} required />

          <select className="input" onChange={handleCourse} required>
            <option value="">Select Course *</option>
            {COURSES.map(c => (
              <option key={c.name}>{c.name}</option>
            ))}
          </select>

          <input
            className="input bg-gray-100"
            readOnly
            value={form.fee ? `$${form.fee} / month` : ""}
            placeholder="Monthly Fee"
          />

          <input
            className="input bg-[#F6F2EA] font-semibold text-[#B8963F]"
            readOnly
            value={form.voucher}
            placeholder="Voucher Code"
          />
        </div>

        {/* TERMS */}
        <div className="mt-8 bg-[#F6F2EA] p-6 rounded-xl">
          <h3 className="font-bold mb-2">Terms & Conditions</h3>
          <ul className="list-disc pl-5 text-sm text-gray-700 mb-3">
            <li>Monthly fee must be paid in advance.</li>
            <li>Classes start after admin verification.</li>
            <li>Fee once paid is non-refundable.</li>
            <li>Student must follow academy rules.</li>
          </ul>

          <label className="flex items-center gap-2">
            <input type="checkbox" name="agree" onChange={handleChange} required />
            I agree to the Terms & Conditions
          </label>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-4 items-center">
          <input type="file" required />
          <button className="btn-primary" disabled={!form.agree}>
            Submit Admission
          </button>
        </div>

      </div>
    </div>
  );
}