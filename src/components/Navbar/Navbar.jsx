
export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">

        <a href="/" className="flex items-center gap-3">
          <img
            src="/fitness-illustration.png"
            alt="Calorie Burn Logo"
            className="w-20 h-12 object-contain"
          />

          <span className="font-bold text-gray-900 text-base sm:text-lg">
            Calorie Burn Predictor
          </span>
        </a>

        <a
          href="/"
          className="text-sm font-semibold text-brand-dark hover:text-brand transition"
        >
          Home
        </a>

      </div>
    </nav>
  );
}
