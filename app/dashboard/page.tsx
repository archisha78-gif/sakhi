import Link from "next/link";

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-pink-50 p-8 relative">

      <div className="absolute top-6 right-6 bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold shadow">
        Conference Prototype
      </div>

      <h1 className="text-5xl font-bold text-pink-600">
        🌸 Sakhi Dashboard
      </h1>

      <p className="text-gray-600 mt-2">
        Welcome! Explore Sakhi's AI-powered features.
      </p>

      <div className="bg-gradient-to-r from-pink-500 to-pink-400 text-white rounded-3xl p-8 shadow-lg mt-8 mb-10">
        <h2 className="text-3xl font-bold">
          Welcome to Sakhi 🌸
        </h2>

        <p className="mt-3 text-pink-100">
          Your safe space for health, wellbeing, safety and support.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">

        <Link href="/chat">
          <div className="bg-white rounded-3xl shadow-lg p-6 hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer">
            <div className="text-5xl">🤖</div>
            <h2 className="text-2xl font-bold mt-4">AI Companion</h2>
            <p className="text-gray-600 mt-2">
              Your personal AI companion for health, wellbeing and guidance.
            </p>
          </div>
        </Link>

        <Link href="/period">
          <div className="bg-white rounded-3xl shadow-lg p-6 hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer">
            <div className="text-5xl">🩸</div>
            <h2 className="text-2xl font-bold mt-4">Period Tracker</h2>
            <p className="text-gray-600 mt-2">
              Track your menstrual cycle and health insights.
            </p>
          </div>
        </Link>

        <Link href="/mood">
          <div className="bg-white rounded-3xl shadow-lg p-6 hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer">
            <div className="text-5xl">😊</div>
            <h2 className="text-2xl font-bold mt-4">Mood Journal</h2>
            <p className="text-gray-600 mt-2">
              Record your daily emotions and reflect on your wellbeing.
            </p>
          </div>
        </Link>

        <Link href="/sos">
          <div className="bg-white rounded-3xl shadow-lg p-6 hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer">
            <div className="text-5xl">🚨</div>
            <h2 className="text-2xl font-bold mt-4">Emergency SOS</h2>
            <p className="text-gray-600 mt-2">
              Quick access to emergency support and safety features.
            </p>
          </div>
        </Link>

        <Link href="/resources">
          <div className="bg-white rounded-3xl shadow-lg p-6 hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer">
            <div className="text-5xl">📚</div>
            <h2 className="text-2xl font-bold mt-4">Resource Hub</h2>
            <p className="text-gray-600 mt-2">
              Explore trusted health, safety and wellness resources.
            </p>
          </div>
        </Link>

        <Link href="/community">
          <div className="bg-white rounded-3xl shadow-lg p-6 hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer">
            <div className="text-5xl">👭</div>
            <h2 className="text-2xl font-bold mt-4">Community</h2>
            <p className="text-gray-600 mt-2">
              Connect with a safe and supportive community.
            </p>
          </div>
        </Link>

        <Link href="/profile">
          <div className="bg-white rounded-3xl shadow-lg p-6 hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer">
            <div className="text-5xl">👤</div>
            <h2 className="text-2xl font-bold mt-4">Profile</h2>
            <p className="text-gray-600 mt-2">
              Manage your personal profile and account settings.
            </p>
          </div>
        </Link>

      </div>

      <p className="text-center text-gray-500 mt-12">
        Sakhi AI • Conference Prototype 2026
      </p>

    </main>
  );
}