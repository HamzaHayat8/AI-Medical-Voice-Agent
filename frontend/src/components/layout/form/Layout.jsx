import React from "react";

function Layout({ children }) {
  return (
    <div className="min-h-screen w-full bg-[#111827] flex  items-center justify-center p-6 font-sans">
      {/* Main Container Card */}
      <div className="relative flex-1 rounded-2xl h-180 overflow-hidden shadow-2xl mb-12 group">
        <div className="absolute inset-0 bg-[conic-gradient(from_0deg,#ff0000,#ff8800,#ffff00,#00ff00,#00ffff,#0000ff,#ff00ff,#ff0000)] animate-[spin_4s_linear_infinite] opacity-75" />

        {/* The Inner Content Container */}
        <div className="relative w-full h-full  rounded-[calc(1rem-3px)] overflow-hidden flex items-center justify-center p-3">
          <img
            className="w-full h-full object-cover rounded-xl"
            src="/src/assets/UX.avif"
            alt="UX Design"
          />
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center">
        <div className="w-full max-w-[580px] bg-white rounded-[24px] p-8 md:p-12 shadow-2xl">
          {children}
        </div>

        {/* External Footer */}
        <div className="flex gap-8 mt-10 text-slate-500 text-xs font-bold uppercase tracking-widest">
          <a href="#" className="hover:text-white transition-colors">
            Terms
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Privacy
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Support
          </a>
        </div>
      </div>
    </div>
  );
}

export default Layout;
