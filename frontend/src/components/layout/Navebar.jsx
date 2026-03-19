import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../common/button";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navebar = [
    { name: "Features", id: "Features" },
    { name: "Templates", id: "Templates" },
    { name: "Pricing", id: "Pricing" },
    { name: "Testimonials", id: "Testimonials" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-gray-200/80 bg-white/70 backdrop-blur-xl">
      <nav className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-16  md:h-20 items-center justify-between">
          {/* Logo + Brand */}
          <div className="flex items-center  gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-indigo-600 to-purple-600 text-white font-bold text-xl shadow-md">
              AI
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
              AI UI Generator
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex   items-center gap-10">
            <nav className="flex gap-8 ">
              {navebar.map((item) => (
                <Link
                  key={item}
                  id={item.id}
                  className="text-md font-medium text-gray-700 transition-colors hover:text-indigo-600"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Auth + CTA buttons */}
          <div className="flex items-center gap-6">
            <Link
              to="/login"
              className="text-base bg-transparent hover:bg-transparent font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className="rounded-xl bg-indigo-600 px-6 py-3 text-base font-semibold text-white shadow-md shadow-indigo-200/50 transition-all hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-300/50 active:scale-[0.98]"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden rounded-lg p-2 text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white py-6 px-4 shadow-lg">
            <div className="flex flex-col gap-5">
              {["Features", "Templates", "Pricing", "Testimonials"].map(
                (item) => (
                  <Link
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="block py-2.5 text-lg font-medium text-gray-800 hover:text-indigo-600 transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item}
                  </Link>
                ),
              )}

              <div className="mt-4 flex flex-col gap-4 pt-4 border-t border-gray-200">
                <Link
                  href="/signin"
                  className="text-center py-3 text-base font-medium text-gray-700 hover:text-gray-900"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Sign In
                </Link>
                <Link
                  href="/get-started"
                  className="text-center rounded-xl bg-indigo-600 px-6 py-3.5 text-base font-semibold text-white shadow-md hover:bg-indigo-700 transition-all"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
