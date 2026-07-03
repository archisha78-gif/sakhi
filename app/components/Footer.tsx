export default function Footer() {
  return (
    <footer className="bg-pink-950 text-white py-14 px-6">

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">

        <div>
          <h2 className="text-3xl font-bold">
            🌸 Sakhi
          </h2>

          <p className="mt-4 text-gray-300">
            Your AI Companion for Women's
            Health, Safety & Wellbeing.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-lg">
            Quick Links
          </h3>

          <ul className="mt-4 space-y-2 text-gray-300">
            <li>Home</li>
            <li>Features</li>
            <li>Vision</li>
            <li>Founder</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg">
            Contact
          </h3>

          <p className="mt-4 text-gray-300">
            archisha@sakhi.ai
          </p>

          <p className="text-gray-300">
            KIIT University
          </p>
        </div>

      </div>

      <hr className="my-8 border-pink-800" />

      <p className="text-center text-gray-400">
        © 2026 Sakhi. All Rights Reserved.
      </p>

    </footer>
  );
}