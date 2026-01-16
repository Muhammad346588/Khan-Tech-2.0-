import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-950/60 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2 cursor-pointer">
            <img src="/logo.png" alt="logo" className="w-7 h-7 sm:w-9 sm:h-9" />
            <span className="text-xl sm:text-2xl font-semibold">
              <span className="text-white">Khan</span>
              <span className="text-blue-400">Tech</span>
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="nav-link">
              Features
            </a>
            <a href="#pricing" className="nav-link">
              Pricing
            </a>
            <a href="#testimonials" className="nav-link">
              Testimonials
            </a>
          </div>

          {/* Hamburger Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-gray-300 hover:text-white transition"
          >
            {isMobileMenuOpen ? (
              <X className="w-7 h-7" />
            ) : (
              <Menu className="w-7 h-7" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-slate-950/95 backdrop-blur-lg 
  transition-all duration-300 ${
    isMobileMenuOpen
      ? "opacity-100 translate-y-0 shadow-2xl shadow-black/40"
      : "opacity-0 -translate-y-5 pointer-events-none"
  }`}
      >
        <div className="flex flex-col items-center space-y-6 py-8">
          <a
            href="#features"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mobile-link"
          >
            Features
          </a>
          <a
            href="#pricing"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mobile-link"
          >
            Pricing
          </a>
          <a
            href="#testimonials"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mobile-link"
          >
            Testimonials
          </a>
        </div>
      </div>
    </nav>
  );
}
