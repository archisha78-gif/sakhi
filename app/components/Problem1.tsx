export default function Problem() {
  return (
    <section className="py-20 px-6 bg-pink-50">
      <div className="max-w-5xl mx-auto text-center">

        <h2 className="text-4xl font-bold text-pink-600">
          Why Sakhi?
        </h2>

        <p className="text-gray-600 mt-4 text-lg">
          Millions of girls silently struggle with period health,
          emotional stress, safety concerns and loneliness.
          Sakhi brings everything together in one safe AI companion.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-12">

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="text-5xl mb-4">🩸</div>
            <h3 className="text-xl font-semibold text-pink-600">
              Period Health
            </h3>
            <p className="text-gray-600 mt-2">
              Many girls forget to track their menstrual cycle and health.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="text-5xl mb-4">💔</div>
            <h3 className="text-xl font-semibold text-pink-600">
              Mental Wellbeing
            </h3>
            <p className="text-gray-600 mt-2">
              Stress, anxiety and overthinking often go unnoticed.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="text-5xl mb-4">🚨</div>
            <h3 className="text-xl font-semibold text-pink-600">
              Personal Safety
            </h3>
            <p className="text-gray-600 mt-2">
              Immediate support is not always available during emergencies.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}