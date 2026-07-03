export default function ChatPage() {
  return (
    <main className="min-h-screen bg-pink-50 p-6">

      <h1 className="text-5xl font-bold text-pink-600">
        🤖 Sakhi AI
      </h1>

      <p className="text-gray-600 mt-2">
        Your personal AI companion
      </p>

      <div className="mt-8 bg-white rounded-3xl shadow-lg p-6 h-[70vh] flex flex-col justify-between">

        <div className="space-y-6">

          <div className="bg-pink-100 inline-block px-5 py-3 rounded-2xl">
            Hi! I'm Sakhi 🌸
          </div>

          <div className="flex justify-end">
            <div className="bg-gray-100 px-5 py-3 rounded-2xl">
              I feel stressed today.
            </div>
          </div>

          <div className="bg-pink-100 inline-block px-5 py-3 rounded-2xl">
            I'm here for you ❤️
          </div>

        </div>

        {/* Bottom Section */}

        <div className="mt-8">

          <div className="w-full bg-yellow-100 border border-yellow-300 rounded-xl py-4 text-center">

            <p className="text-yellow-800 font-semibold text-lg">
              🚧 Feature Under Development
            </p>

          </div>

        </div>

      </div>

    </main>
  );
}