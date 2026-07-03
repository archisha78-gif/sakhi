export default function Founder() {
  return (
    <section className="py-20 px-6 bg-pink-50">
      <div className="max-w-6xl mx-auto">

        <div className="text-center">
          <h2 className="text-4xl font-bold text-pink-600">
            Meet the Founder
          </h2>

          <p className="text-gray-600 mt-4 text-lg">
            The vision behind Sakhi.
          </p>
        </div>

        <div className="mt-12 bg-white rounded-3xl shadow-xl p-10">

          <div className="flex flex-col items-center">

            <div className="w-36 h-36 rounded-full bg-pink-100 flex items-center justify-center text-7xl">
              👩‍💻
            </div>

            <h3 className="text-3xl font-bold text-pink-600 mt-6">
              Archisha Mehta
            </h3>

            <p className="text-gray-500 mt-2">
              Founder of Sakhi • B.Tech CSE (AI & ML) • KIIT University
            </p>

            <p className="text-gray-700 mt-8 text-lg leading-8 text-center max-w-3xl">
              Sakhi was born from a simple idea—to create an AI companion
              that genuinely understands and supports girls in their daily lives.
              From period tracking and emotional wellbeing to emergency safety,
              Sakhi combines Artificial Intelligence with empathy to provide
              one trusted platform where every girl feels heard, safe and empowered.
            </p>

          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-12">

            <div className="bg-pink-50 rounded-2xl p-6 shadow-lg text-center">
              <div className="text-4xl">🎓</div>
              <h4 className="font-bold text-pink-600 mt-3">
                Education
              </h4>
              <p className="text-gray-600 mt-2">
                B.Tech CSE (AI & ML)
                <br />
                KIIT University
              </p>
            </div>

            <div className="bg-pink-50 rounded-2xl p-6 shadow-lg text-center">
              <div className="text-4xl">💡</div>
              <h4 className="font-bold text-pink-600 mt-3">
                Mission
              </h4>
              <p className="text-gray-600 mt-2">
                Empower every girl using AI-driven healthcare,
                safety and emotional support.
              </p>
            </div>

            <div className="bg-pink-50 rounded-2xl p-6 shadow-lg text-center">
              <div className="text-4xl">🚀</div>
              <h4 className="font-bold text-pink-600 mt-3">
                Vision
              </h4>
              <p className="text-gray-600 mt-2">
                Build India's most trusted AI platform
                for women and girls.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}