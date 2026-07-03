export default function Vision() {
  return (
    <section className="py-20 px-6 bg-pink-50">
      <div className="max-w-5xl mx-auto text-center">

        <h2 className="text-4xl font-bold text-pink-600">
          Our Vision
        </h2>

        <p className="text-gray-600 mt-6 text-lg leading-8">
          Sakhi aims to become the most trusted AI companion for girls by
          combining healthcare, emotional wellbeing and personal safety
          into one intelligent platform.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-14">

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="text-5xl">🌸</div>
            <h3 className="text-xl font-bold text-pink-600 mt-4">
              Empower
            </h3>
            <p className="text-gray-600 mt-3">
              Helping every girl feel confident, informed and supported.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="text-5xl">🤖</div>
            <h3 className="text-xl font-bold text-pink-600 mt-4">
              AI Support
            </h3>
            <p className="text-gray-600 mt-3">
              Smart AI guidance available anytime for health and wellbeing.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="text-5xl">🛡️</div>
            <h3 className="text-xl font-bold text-pink-600 mt-4">
              Safe Future
            </h3>
            <p className="text-gray-600 mt-3">
              Creating a safer digital ecosystem where every girl feels protected.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}