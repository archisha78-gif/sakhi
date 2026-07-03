export default function PeriodTracker() {
  return (
    <main className="min-h-screen bg-pink-50 p-8">
      <h1 className="text-4xl font-bold text-pink-600 mb-6">
        🌸 Period Tracker
      </h1>

      <div className="bg-white rounded-3xl shadow-lg p-8 max-w-4xl">

        <h2 className="text-3xl font-semibold mb-4">
          Track your menstrual cycle
        </h2>

        <p className="text-gray-600 mb-8">
          This feature will help predict upcoming periods, fertile window,
          ovulation and provide personalized health insights.
        </p>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-pink-100 rounded-2xl p-6">
            <h3 className="font-bold text-lg">Last Period</h3>
            <p className="text-gray-600 mt-2">Coming Soon</p>
          </div>

          <div className="bg-pink-100 rounded-2xl p-6">
            <h3 className="font-bold text-lg">Next Period</h3>
            <p className="text-gray-600 mt-2">Coming Soon</p>
          </div>

          <div className="bg-pink-100 rounded-2xl p-6">
            <h3 className="font-bold text-lg">Cycle Length</h3>
            <p className="text-gray-600 mt-2">Coming Soon</p>
          </div>

          <div className="bg-pink-100 rounded-2xl p-6">
            <h3 className="font-bold text-lg">Ovulation</h3>
            <p className="text-gray-600 mt-2">Coming Soon</p>
          </div>

        </div>

        <div className="mt-8 bg-yellow-50 border border-yellow-300 rounded-2xl p-5 text-center">
          <h3 className="text-xl font-bold text-yellow-700">
            🚧 Feature Under Development
          </h3>

          <p className="text-gray-600 mt-3">
            This feature is currently under development and will be
            available in the next release of Sakhi.
          </p>
        </div>

      </div>
    </main>
  );
}