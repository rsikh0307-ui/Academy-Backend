const fees = [
  {
    section: "📘 Quran Reading Courses",
    items: [
      { name: "Qaida", price: "$20 / month" },
      { name: "Basic Quran Reading", price: "$22 / month" },
      { name: "Quran Reading with Tajweed", price: "$25 / month" },
      { name: "Advanced Tajweed", price: "$28 / month", coming: true },
      { name: "Quran Recitation Improvement", price: "$25 / month" },
      { name: "Quran with Urdu Translation", price: "$28 / month" },
      { name: "Quran with English Translation", price: "$28 / month", coming: true },
      { name: "Quran with Tafseer", price: "$30 / month", coming: true },
    ],
  },
  {
    section: "🧠 Hifz Programs",
    items: [
      { name: "Hifz-e-Quran (Full Time)", price: "$45 / month", coming: true },
      { name: "Hifz-e-Quran (Part Time)", price: "$35 / month" },
      { name: "Nazra + Hifz", price: "$32 / month" },
      { name: "Hifz Revision (Muraja‘ah)", price: "$25 / month" },
    ],
  },
  {
    section: "🕌 Islamic Studies",
    items: [
      { name: "Tafseer-e-Quran (Selected Surahs)", price: "$28 / month" },
      { name: "Hadith Studies", price: "$25 / month", coming: true },
      { name: "Seerah-e-Nabi ﷺ", price: "$25 / month", coming: true },
      { name: "Basic Aqeedah", price: "$22 / month", coming: true },
      { name: "Fiqh (Daily Masail)", price: "$22 / month", coming: true },
    ],
  },
  {
    section: "📖 Arabic Courses",
    items: [
      { name: "Quranic Arabic", price: "$28 / month", coming: true },
      { name: "Arabic Grammar for the Quran", price: "$30 / month", coming: true },
      { name: "Arabic Vocabulary", price: "$22 / month", coming: true },
    ],
  },
  {
    section: "🎙️ Special & Skill Courses",
    items: [
      { name: "Qirat Course", price: "$40 / month", coming: true },
      { name: "Voice & Makharij Training", price: "$28 / month", coming: true },
      { name: "Kids Quran Course", price: "$20 / month", coming: true },
      { name: "Adults Quran Course", price: "$25 / month", coming: true },
      { name: "Teacher Training Course", price: "$45 / month", coming: true },
    ],
  },
];

export default function FeeStructure() {
  return (
    <div className="bg-[#FFF7ED] min-h-screen py-16 px-6">
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <h1 className="text-4xl font-bold text-center mb-3 text-gray-900">
          Fee Structure
        </h1>
        <p className="text-center text-gray-600 mb-12">
          Start Your Quran Journey with Affordable Monthly Packages
        </p>

        {/* SECTIONS */}
        <div className="space-y-12">
          {fees.map((section, i) => (
            <div key={i}>
              <h2 className="text-2xl font-bold mb-6 text-gray-800">
                {section.section}
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                {section.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white p-5 rounded-xl shadow relative"
                  >
                    {item.coming === true && (
                      <span className="absolute top-3 right-3 bg-orange-500 text-white text-xs px-3 py-1 rounded-full font-semibold">
                        Coming Soon
                      </span>
                    )}

                    <h3 className="text-lg font-semibold text-gray-900">
                      {item.name}
                    </h3>

                    <p className="text-orange-600 font-bold mt-2">
                      {item.price}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}