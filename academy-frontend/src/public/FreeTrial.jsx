export default function FreeTrial() {
  return (
    <div className="bg-[#FFF7ED] min-h-screen py-16 px-6">
      <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow">

        <h1 className="text-2xl font-bold mb-4 text-center">
          Free Trial Class
        </h1>

        <form className="space-y-4">
          <input className="border p-2 w-full rounded" placeholder="Student Name" />
          <input className="border p-2 w-full rounded" placeholder="Parent Email" />
          <input className="border p-2 w-full rounded" placeholder="WhatsApp Number" />

          <button className="w-full bg-orange-500 text-white py-2 rounded">
            Submit Request
          </button>
        </form>

      </div>
    </div>
  );
}