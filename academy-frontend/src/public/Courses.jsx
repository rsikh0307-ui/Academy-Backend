const courses = [
  {
    title: "Qaida",
    desc: "Learn Arabic letters, pronunciation, and reading basics. Ideal for beginners and kids.",
  },
  {
    title: "Basic Quran Reading",
    desc: "Develop fluency in Quran reading without detailed Tajweed rules.",
  },
  {
    title: "Quran Reading with Tajweed",
    desc: "Learn correct Quran recitation with essential Tajweed rules.",
  },
  {
    title: "Advanced Tajweed",
    desc: "Learn advanced Tajweed rules like Ikhfa, Idgham, Qalqalah.",
    coming: true,
  },
  {
    title: "Quran Recitation Improvement",
    desc: "Improve fluency, rhythm, confidence, and clarity in recitation.",
  },
  {
    title: "Quran with Urdu Translation",
    desc: "Recite Quran with Urdu translation to understand its meaning.",
  },
  {
    title: "Quran with English Translation",
    desc: "Understand Quran through English translation.",
    coming: true,
  },
  {
    title: "Quran with Tafseer",
    desc: "Learn selected Surahs with authentic and simple Tafseer.",
    coming: true,
  },
  {
    title: "Hifz-e-Quran",
    desc: "Complete Quran memorization with daily lessons and revision.",
    coming: true,
  },
  {
    title: "Hifz-e-Quran (Part Time)",
    desc: "Flexible Hifz program for working students and children.",
  },
  {
    title: "Nazra + Hifz",
    desc: "Strengthen reading while memorizing selected Surahs or Paras.",
  },
  {
    title: "Hifz Revision (Muraja‘ah)",
    desc: "Revision course for students who have completed Hifz.",
  },
  {
    title: "Tafseer-e-Quran (Selected Surahs)",
    desc: "Understand Juz Amma and famous Surahs with easy Tafseer.",
  },
  {
    title: "Hadith Studies",
    desc: "Study selected Ahadith and their application in daily life.",
    coming: true,
  },
  {
    title: "Seerah-e-Nabi ﷺ",
    desc: "Learn the complete life of Prophet Muhammad ﷺ.",
    coming: true,
  },
  {
    title: "Basic Aqeedah",
    desc: "Understand core Islamic beliefs and fundamentals of faith.",
    coming: true,
  },
  {
    title: "Fiqh (Daily Masail)",
    desc: "Learn Islamic rulings for daily life in a simple way.",
    coming: true,
  },
  {
    title: "Quranic Arabic",
    desc: "Understand basic Quranic Arabic.",
    coming: true,
  },
  {
    title: "Arabic Grammar for Quran",
    desc: "Learn Nahw & Sarf for Quran understanding.",
    coming: true,
  },
  {
    title: "Arabic Vocabulary",
    desc: "Learn common Quranic words and root meanings.",
    coming: true,
  },
  {
    title: "Qirat Course",
    desc: "Learn different styles of Qirat with practice.",
    coming: true,
  },
  {
    title: "Voice & Makharij Training",
    desc: "Improve articulation, voice control, and tone.",
    coming: true,
  },
  {
    title: "Kids Quran Course",
    desc: "Specially designed Quran learning for kids.",
    coming: true,
  },
  {
    title: "Adults Quran Course",
    desc: "Slow-paced Quran learning for adults.",
    coming: true,
  },
  {
    title: "Teacher Training Course",
    desc: "Train Quran teachers with online teaching methods.",
    coming: true,
  },
];

export default function Courses() {
  return (
    <div className="bg-[#FFF7ED] min-h-screen py-16 px-6">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <h1 className="text-4xl font-bold text-center mb-4 text-gray-900">
          Our Courses
        </h1>
        <p className="text-center text-gray-600 mb-12">
          Comprehensive Quran & Islamic Studies Programs
        </p>

        {/* COURSES GRID */}
        <div className="grid md:grid-cols-3 gap-8">
          {courses.map((c, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl shadow relative hover:shadow-xl transition"
            >
              {/* COMING SOON BADGE */}
              {c.coming === true && (
                <span className="absolute top-3 right-3 bg-orange-500 text-white text-xs px-3 py-1 rounded-full font-semibold shadow">
                  Coming Soon
                </span>
              )}

              <h3 className="text-lg font-bold mb-2 text-gray-900">
                {c.title}
              </h3>

              <p className="text-gray-600 text-sm">
                {c.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}