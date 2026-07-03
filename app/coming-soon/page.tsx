import Link from "next/link";

export default function ComingSoon() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-pink-50 px-6">
      <div className="bg-white rounded-3xl shadow-xl p-10 max-w-2xl text-center">

        <div className="text-7xl">🚧</div>

        <h1 className="text-5xl font-bold text-pink-600 mt-6">
          Feature Under Development
        </h1>

        <p className="text-gray-600 mt-6 text-lg leading-8">
          This module is currently under development as part of the
          Sakhi AI ecosystem.
        </p>

        <div className="bg-pink-50 rounded-2xl p-6 mt-8 text-left">
          <h2 className="font-bold text-pink-600 text-xl">
            Planned Features
          </h2>

          <ul className="mt-4 space-y-3 text-gray-700">
            <li>🤖 AI-powered assistance</li>
            <li>🩺 Personalized health insights</li>
            <li>🔒 Privacy-first experience</li>
            <li>📊 Smart recommendations</li>
            <li>⚡ Real-time updates</li>
          </ul>
        </div>

        <Link
          href="/dashboard"
          className="inline-block mt-10 bg-pink-600 text-white px-8 py-4 rounded-xl hover:bg-pink-700"
        >
          Back to Dashboard
        </Link>

      </div>
    </main>
  );
}