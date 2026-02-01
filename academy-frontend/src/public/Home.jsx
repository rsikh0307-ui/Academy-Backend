export default function Home() {
  return (
    <div className="bg-[#FFF7ED] text-gray-800">

      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
          Learn Quran Online with Qualified Teachers
        </h1>

        <p className="text-lg text-gray-600 max-w-2xl mb-6">
          A trusted online Islamic education platform for kids and adults.
          Learn Quran with Tajweed from the comfort of your home.
        </p>

        <a
          href="/courses"
          className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full text-lg font-semibold"
        >
          View Courses
        </a>
      </section>

      {/* FEATURES */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8 text-center">

          <div className="p-6 rounded-xl shadow">
            <h3 className="text-xl font-bold mb-2">📖 Online Quran</h3>
            <p className="text-gray-600">
              Learn Quran with proper Tajweed and pronunciation.
            </p>
          </div>

          <div className="p-6 rounded-xl shadow">
            <h3 className="text-xl font-bold mb-2">👨‍🏫 Qualified Teachers</h3>
            <p className="text-gray-600">
              Certified male & female teachers with experience.
            </p>
          </div>

          <div className="p-6 rounded-xl shadow">
            <h3 className="text-xl font-bold mb-2">🖥 Live Classes</h3>
            <p className="text-gray-600">
              Interactive live sessions with attendance & recordings.
            </p>
          </div>

        </div>
      </section>

      {/* COURSES */}
      <section className="py-16 bg-[#FFF7ED]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-10">Our Courses</h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="font-bold text-lg mb-2">Quran Reading</h3>
              <p className="text-gray-600">
                For beginners to read Quran fluently.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="font-bold text-lg mb-2">Tajweed Course</h3>
              <p className="text-gray-600">
                Learn Quran with full Tajweed rules.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="font-bold text-lg mb-2">Hifz Program</h3>
              <p className="text-gray-600">
                Memorize Quran with daily revision plan.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white py-6 text-center">
        <p>© 2026 Al Mustafa Online Academy. All rights reserved.</p>
      </footer>

    </div>
  );
}