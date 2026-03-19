import React from "react";

function Right_sidebar() {
  return (
    <aside className="w-80 bar h-screen overflow-y-auto  border-l border-slate-700 hidden xl:flex flex-col">
      <div className="border-b border-slate-700 px-6 py-4">
        <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
          <i className="fas fa-cog text-purple-400"></i>
          Properties
        </h3>

        <div className="mb-4">
          <label className="block text-xs font-semibold text-slate-400 mb-2">
            Selected Element
          </label>
          <select className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-200 text-sm focus:outline-none focus:border-purple-500 transition">
            <option>Hero Heading</option>
            <option>CTA Button</option>
            <option>Feature Card</option>
            <option>Navigation Bar</option>
          </select>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-2">
              Font Size
            </label>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="12"
                max="72"
                value="48"
                className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-600"
              />
              <span className="text-xs text-slate-400 w-8">48px</span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-2">
              Color
            </label>
            <div className="flex gap-2">
              <input
                type="color"
                value="#e879f9"
                className="w-12 h-10 rounded-lg cursor-pointer border border-slate-700"
              />
              <input
                type="text"
                value="#e879f9"
                className="flex-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-200 text-xs focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-2">
              Opacity
            </label>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="0"
                max="100"
                value="100"
                className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-600"
              />
              <span className="text-xs text-slate-400 w-8">100%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 border-b border-slate-700">
        <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
          <i className="fas fa-lightbulb text-yellow-400"></i>
          AI Suggestions
        </h3>

        <div className="space-y-3">
          <button className="w-full text-left p-3 rounded-lg bg-yellow-600/10 hover:bg-yellow-600/20 transition border border-yellow-500/30 group">
            <div className="flex items-start gap-2">
              <i className="fas fa-circle-check text-yellow-400 text-sm mt-1"></i>
              <div>
                <p className="text-xs font-semibold text-yellow-300">
                  Better Color Contrast
                </p>
                <p className="text-xs text-yellow-200 mt-1">
                  Improve accessibility by using darker text
                </p>
              </div>
            </div>
          </button>

          <button className="w-full text-left p-3 rounded-lg bg-cyan-600/10 hover:bg-cyan-600/20 transition border border-cyan-500/30 group">
            <div className="flex items-start gap-2">
              <i className="fas fa-bulb text-cyan-400 text-sm mt-1"></i>
              <div>
                <p className="text-xs font-semibold text-cyan-300">
                  Add Call-to-Action
                </p>
                <p className="text-xs text-cyan-200 mt-1">
                  Include a secondary button for better UX
                </p>
              </div>
            </div>
          </button>
        </div>
      </div>

      <div className="p-6 border-b border-slate-700">
        <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
          <i className="fas fa-download text-emerald-400"></i>
          Export Settings
        </h3>

        <div className="space-y-2">
          <label className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition cursor-pointer group">
            <input
              type="radio"
              name="export"
              checked=""
              className="w-4 h-4 accent-purple-600"
            />
            <div>
              <p className="text-sm text-slate-300 group-hover:text-slate-200">
                HTML + CSS
              </p>
              <p className="text-xs text-slate-500">Clean, semantic markup</p>
            </div>
          </label>

          <label className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition cursor-pointer group">
            <input
              type="radio"
              name="export"
              className="w-4 h-4 accent-purple-600"
            />
            <div>
              <p className="text-sm text-slate-300 group-hover:text-slate-200">
                React Component
              </p>
              <p className="text-xs text-slate-500">JSX with Tailwind CSS</p>
            </div>
          </label>

          <label className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition cursor-pointer group">
            <input
              type="radio"
              name="export"
              className="w-4 h-4 accent-purple-600"
            />
            <div>
              <p className="text-sm text-slate-300 group-hover:text-slate-200">
                Vue Component
              </p>
              <p className="text-xs text-slate-500">Vue 3 with Tailwind CSS</p>
            </div>
          </label>
        </div>
      </div>

      <div className="p-6 mb-22">
        <h3 className="text-xs font-semibold text-slate-400 mb-3 uppercase tracking-wide">
          File Information
        </h3>
        <div className="space-y-3 text-xs">
          <div className="flex justify-between">
            <span className="text-slate-500">Created</span>
            <span className="text-slate-400">Today, 2:45 PM</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Modified</span>
            <span className="text-slate-400">2 mins ago</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Size</span>
            <span className="text-slate-400">2.4 MB</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Version</span>
            <span className="text-slate-400">v2.3</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Right_sidebar;
