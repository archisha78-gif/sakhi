export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-pink-50 p-8">

      <div className="flex items-center gap-4 mb-2">
        <h1 className="text-5xl font-bold text-pink-600">
          👤 My Profile
        </h1>

        <div className="bg-yellow-100 border border-yellow-300 text-yellow-800 px-4 py-2 rounded-xl font-semibold text-sm">
          🚧 Under Development
        </div>
      </div>

      <p className="text-gray-600 mb-8">
        Manage your Sakhi profile and personalize your experience.
      </p>

      <div className="bg-white rounded-3xl shadow-lg p-8 max-w-4xl">

        <div className="flex items-center gap-6 mb-8">

          <div className="w-24 h-24 rounded-full bg-pink-200 flex items-center justify-center text-5xl">
            👩
          </div>

          <div>
            <h2 className="text-3xl font-bold text-pink-600">
              User Profile
            </h2>

            <p className="text-gray-600">
              Personal details will be available soon.
            </p>
          </div>

        </div>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-pink-100 rounded-2xl p-5">
            <h3 className="font-bold text-lg">Name</h3>
            <p className="text-gray-600 mt-2">Coming Soon</p>
          </div>

          <div className="bg-pink-100 rounded-2xl p-5">
            <h3 className="font-bold text-lg">Age</h3>
            <p className="text-gray-600 mt-2">Coming Soon</p>
          </div>

          <div className="bg-pink-100 rounded-2xl p-5">
            <h3 className="font-bold text-lg">Email</h3>
            <p className="text-gray-600 mt-2">Coming Soon</p>
          </div>

          <div className="bg-pink-100 rounded-2xl p-5">
            <h3 className="font-bold text-lg">Preferences</h3>
            <p className="text-gray-600 mt-2">Coming Soon</p>
          </div>

        </div>

      </div>

    </main>
  );
}