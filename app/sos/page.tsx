export default function SOSPage() {
  return (
    <main className="min-h-screen bg-pink-50 p-8">

      <div className="flex items-center gap-4 mb-2">
        <h1 className="text-5xl font-bold text-pink-600">
          🚨 Emergency SOS
        </h1>

        <div className="bg-yellow-100 border border-yellow-300 text-yellow-800 px-4 py-2 rounded-xl font-semibold text-sm">
          🚧 Under Development
        </div>
      </div>

      <p className="text-gray-600 mb-8">
        Stay safe with instant emergency assistance.
      </p>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="bg-white rounded-3xl shadow-lg p-6">
          <div className="text-5xl">📞</div>

          <h2 className="text-2xl font-bold text-pink-600 mt-4">
            Emergency Contacts
          </h2>

          <p className="text-gray-600 mt-2">
            Quickly contact trusted family members and emergency services.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6">
          <div className="text-5xl">📍</div>

          <h2 className="text-2xl font-bold text-pink-600 mt-4">
            Live Location
          </h2>

          <p className="text-gray-600 mt-2">
            Share your live location with trusted contacts during emergencies.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6">
          <div className="text-5xl">🚔</div>

          <h2 className="text-2xl font-bold text-pink-600 mt-4">
            Nearby Help
          </h2>

          <p className="text-gray-600 mt-2">
            Find nearby police stations, hospitals and emergency services.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6">
          <div className="text-5xl">🛡️</div>

          <h2 className="text-2xl font-bold text-pink-600 mt-4">
            Safety Tips
          </h2>

          <p className="text-gray-600 mt-2">
            Learn practical safety tips for different situations.
          </p>
        </div>

      </div>

    </main>
  );
}