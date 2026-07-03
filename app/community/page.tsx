export default function CommunityPage() {
  return (
    <main className="min-h-screen bg-pink-50 p-8">

      <div className="flex items-center gap-4 mb-2">
        <h1 className="text-5xl font-bold text-pink-600">
          🧑‍🤝‍🧑 Sakhi Community
        </h1>

        <div className="bg-yellow-100 border border-yellow-300 text-yellow-800 px-4 py-2 rounded-xl font-semibold text-sm">
          🚧 Under Development
        </div>
      </div>

      <p className="text-gray-600 mb-8">
        Connect, learn and grow with a safe community.
      </p>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white rounded-3xl shadow-lg p-6">
          <div className="text-5xl">💬</div>
          <h2 className="text-2xl font-bold text-pink-600 mt-4">
            Discussion Forum
          </h2>
          <p className="text-gray-600 mt-2">
            Ask questions anonymously and share experiences.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6">
          <div className="text-5xl">🎤</div>
          <h2 className="text-2xl font-bold text-pink-600 mt-4">
            Expert Sessions
          </h2>
          <p className="text-gray-600 mt-2">
            Join webinars with doctors and mental health experts.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6">
          <div className="text-5xl">🤝</div>
          <h2 className="text-2xl font-bold text-pink-600 mt-4">
            Support Groups
          </h2>
          <p className="text-gray-600 mt-2">
            Connect with people facing similar challenges.
          </p>
        </div>

      </div>

    </main>
  );
}