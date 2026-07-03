export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-pink-50 p-8">

      <div className="flex items-center gap-4 mb-2">
        <h1 className="text-5xl font-bold text-pink-600">
          📚 Resource Hub
        </h1>

        <div className="bg-yellow-100 border border-yellow-300 text-yellow-800 px-4 py-2 rounded-xl font-semibold text-sm">
          🚧 Under Development
        </div>
      </div>

      <p className="text-gray-600 mb-8">
        Learn about women's health, safety and wellness.
      </p>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white rounded-3xl shadow-lg p-6">
          <div className="text-5xl">🩸</div>
          <h2 className="text-2xl font-bold text-pink-600 mt-4">
            Menstrual Health
          </h2>
          <p className="text-gray-600 mt-2">
            Learn about periods, symptoms, hygiene and cycle tracking.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6">
          <div className="text-5xl">🥗</div>
          <h2 className="text-2xl font-bold text-pink-600 mt-4">
            Nutrition
          </h2>
          <p className="text-gray-600 mt-2">
            Healthy food habits for energy and wellbeing.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6">
          <div className="text-5xl">🧘</div>
          <h2 className="text-2xl font-bold text-pink-600 mt-4">
            Mental Wellness
          </h2>
          <p className="text-gray-600 mt-2">
            Stress management and emotional wellbeing.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6">
          <div className="text-5xl">🛡️</div>
          <h2 className="text-2xl font-bold text-pink-600 mt-4">
            Personal Safety
          </h2>
          <p className="text-gray-600 mt-2">
            Learn safety tips and emergency preparedness.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6">
          <div className="text-5xl">🏃</div>
          <h2 className="text-2xl font-bold text-pink-600 mt-4">
            Fitness
          </h2>
          <p className="text-gray-600 mt-2">
            Simple exercises for a healthier lifestyle.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6">
          <div className="text-5xl">❤️</div>
          <h2 className="text-2xl font-bold text-pink-600 mt-4">
            Self Care
          </h2>
          <p className="text-gray-600 mt-2">
            Build healthy routines for overall wellbeing.
          </p>
        </div>

      </div>

    </main>
  );
}