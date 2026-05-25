import { Link } from "react-router-dom";


export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/Logo.jpeg" alt="KarobarOne" className="h-10 w-10 rounded-lg" />
            <span className="text-xl font-semibold text-gray-900">KarobarOne</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-gray-700 hover:text-[#5b4ef9] transition-colors">
              Home
            </a>
            <a href="#offerings" className="text-gray-700 hover:text-[#5b4ef9] transition-colors">
              Offerings
            </a>
            <a href="#about" className="text-gray-700 hover:text-[#5b4ef9] transition-colors">
              About
            </a>
            <a href="#testimonials" className="text-gray-700 hover:text-[#5b4ef9] transition-colors">
              Testimonials
            </a>
            <a href="#pricing" className="text-gray-700 hover:text-[#5b4ef9] transition-colors">
              Pricing
            </a>
          </div>

          <Link
            to="/login"
            className="bg-[#5b4ef9] text-white px-6 py-2 rounded-lg hover:bg-[#4a3ee0] transition-colors"
          >
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
}
