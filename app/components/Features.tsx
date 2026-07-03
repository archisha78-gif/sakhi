export default function Features() {
  return (
    <section id="features" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-4xl font-bold text-pink-600">
          Features
        </h2>

        <p className="text-gray-600 mt-4 text-lg">
          Everything a girl needs in one intelligent AI companion.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">

          <div className="bg-pink-50 rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
            <div className="text-5xl">🩸</div>
            <h3 className="text-xl font-bold mt-4 text-pink-600">
              Period Tracker
            </h3>
            <p className="text-gray-600 mt-3">
              Smart cycle prediction, reminders and health insights.
            </p>
          </div>

          <div className="bg-pink-50 rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
            <div className="text-5xl">🤖</div>
            <h3 className="text-xl font-bold mt-4 text-pink-600">
              AI Companion
            </h3>
            <p className="text-gray-600 mt-3">
              A friendly AI companion to answer health and wellness questions.
            </p>
          </div>

          <div className="bg-pink-50 rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
            <div className="text-5xl">😊</div>
            <h3 className="text-xl font-bold mt-4 text-pink-600">
              Mood Journal
            </h3>
            <p className="text-gray-600 mt-3">
              Record daily emotions and receive personalized wellness tips.
            </p>
          </div>

          <div className="bg-pink-50 rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
            <div className="text-5xl">🚨</div>
            <h3 className="text-xl font-bold mt-4 text-pink-600">
              Emergency SOS
            </h3>
            <p className="text-gray-600 mt-3">
              Instantly alert trusted contacts during emergencies.
            </p>
          </div>

          <div className="bg-pink-50 rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
            <div className="text-5xl">📅</div>
            <h3 className="text-xl font-bold mt-4 text-pink-600">
              Health Calendar
            </h3>
            <p className="text-gray-600 mt-3">
              Keep track of appointments, medicines and important dates.
            </p>
          </div>

          <div className="bg-pink-50 rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
            <div className="text-5xl">🔒</div>
            <h3 className="text-xl font-bold mt-4 text-pink-600">
              Privacy First
            </h3>
            <p className="text-gray-600 mt-3">
              Your personal health data remains secure and confidential.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}