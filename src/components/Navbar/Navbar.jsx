import { Flame } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand flex items-center justify-center">
            <Flame className="text-white" size={20} />
          </div>
          <span className="font-semibold">Calorie Burn Predictor</span>
        </div>

        <div className="flex gap-6 text-sm">
          <a href="#" className="font-semibold text-brand-dark">Home</a>
          <a href="#" className="text-gray-500">About</a>
        </div>
      </div>
    </nav>
  );
}