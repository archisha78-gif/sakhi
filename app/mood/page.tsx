export default function MoodJournal() {
  return (
    <main className="min-h-screen bg-pink-50 p-8">

      <h1 className="text-5xl font-bold text-pink-600 mb-2">
        😊 Mood Journal
      </h1>

      <p className="text-gray-600 mb-8">
        Track how you feel every day
      </p>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-10">

        <div className="bg-white rounded-2xl shadow-md p-6 text-center">
          <div className="text-3xl">😊</div>
          <h3 className="font-semibold mt-3">Happy</h3>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 text-center">
          <div className="text-3xl">🙂</div>
          <h3 className="font-semibold mt-3">Good</h3>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 text-center">
          <div className="text-3xl">😐</div>
          <h3 className="font-semibold mt-3">Normal</h3>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 text-center">
          <div className="text-3xl">😔</div>
          <h3 className="font-semibold mt-3">Sad</h3>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 text-center">
          <div className="text-3xl">😣</div>
          <h3 className="font-semibold mt-3">Stressed</h3>
        </div>

      </div>

      <div className="bg-white rounded-3xl shadow-lg p-8">

        <h2 className="text-3xl font-bold text-pink-600 mb-6">
          Daily Notes
        </h2>

        <textarea
          placeholder="How are you feeling today?"
          className="w-full h-48 border rounded-2xl p-5 outline-none"
        ></textarea>

        <div className="flex items-center gap-4 mt-6">

          <button className="bg-pink-600 text-white px-6 py-3 rounded-xl hover:bg-pink-700">
            Save Journal
          </button>

          <div className="bg-yellow-100 border border-yellow-300 text-yellow-800 px-5 py-3 rounded-xl font-semibold">
            🚧 Under Development
          </div>

        </div>

      </div>

    </main>
  );
}