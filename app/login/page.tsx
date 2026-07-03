import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-pink-50 flex items-center justify-center p-6">

      <div className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-md">

        <div className="text-center">
          <div className="text-6xl mb-4">🌸</div>

          <h1 className="text-5xl font-bold text-pink-600">
            Welcome Back
          </h1>

          <p className="text-gray-500 mt-3">
            Sign in to continue to Sakhi
          </p>
        </div>

        <div className="mt-8">

          <label className="block text-gray-700 font-medium mb-2">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            className="w-full border rounded-xl p-4 mb-6 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />

          <label className="block text-gray-700 font-medium mb-2">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
            className="w-full border rounded-xl p-4 mb-8 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />

          <Link href="/dashboard">
            <button className="w-full bg-pink-600 hover:bg-pink-700 text-white py-4 rounded-xl text-lg font-semibold transition">
              Login
            </button>
          </Link>

          <div className="mt-8 bg-pink-50 border border-pink-200 rounded-2xl p-4 text-center">

            <p className="text-pink-700 font-bold">
              🌸 Conference Prototype
            </p>

            <p className="text-gray-600 text-sm mt-2">
              No account is required for this demonstration.
            </p>

            <p className="text-gray-600 text-sm">
              Simply click the <span className="font-semibold text-pink-600">Login</span> button to explore Sakhi.
            </p>

          </div>

        </div>

      </div>

    </main>
  );
}