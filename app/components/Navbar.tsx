export default function Navbar() {
  return (
    <nav className="bg-pink-500 text-white px-8 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-2xl font-bold">🌸 Sakhi</h1>

      <div className="flex gap-6">
        <a href="#" className="hover:text-pink-200">Home</a>
        <a href="#" className="hover:text-pink-200">AI Chat</a>
        <a href="#" className="hover:text-pink-200">Tracker</a>
        <a href="#" className="hover:text-pink-200">SOS</a>
      </div>

      <button className="bg-white text-pink-500 px-4 py-2 rounded-full font-semibold hover:bg-pink-100">
        Login
      </button>
    </nav>
  );
}