import {
  AppWindowMac,
  CreditCard,
  CrownIcon,
  Layers,
  LayoutDashboard,
  Plus,
  ShoppingCart,
  Wand2,
} from "lucide-react";
import { Button } from "../../common/button";
import React from "react";
import { NavLink } from "react-router-dom";

function Sidebar() {
  const data = [
    {
      name: "Landing Pages",
      icon: <AppWindowMac className="w-4 h-4" />,
      num: "AI",
    },
    {
      name: "Dashboard",
      icon: <LayoutDashboard className="w-4 h-4" />,
      num: 12,
    },
    {
      name: "Pricing Cards",
      icon: <CreditCard className="w-4 h-4" />,
      num: 8,
    },
    {
      name: "E-Commerce Store",
      icon: <ShoppingCart className="w-4 h-4" />,
      num: 6,
    },
  ];

  return (
    <div className="w-64 bar h-screen sticky top-0 overflow-y-auto border-r border-slate-700 hidden lg:flex flex-col">
      <div className="p-6 border-b border-slate-700">
        <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
          <Wand2 className="w-4 h-4" />
          Generate UI
        </h3>
        <Button className="w-full py-6 bg-linear-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white  rounded-lg font-semibold transition neon-glow flex items-center justify-center gap-2">
          <Plus className="w-4 h-4" />
          New Generation
        </Button>
      </div>

      <div className="p-6 border-b border-slate-700">
        <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
          <Layers className="w-4 h-4" />
          Templates
        </h3>
        <div className="space-y-2">
          {data.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) =>
                `w-full px-3 py-4 rounded-lg border border-purple-500/50 text-slate-200 transition flex items-center gap-2 hover:bg-purple-600/50 ${
                  isActive
                    ? "bg-purple-600/30 border-purple-400"
                    : "bg-transparent"
                }`
              }
            >
              {item.icon}
              <span className="text-sm">{item.name}</span>
              <span className="ml-auto text-xs bg-purple-600 px-2 py-1 rounded-full">
                {item.num}
              </span>
            </NavLink>
          ))}
        </div>
      </div>

      <div className="p-6 border-b border-slate-700 flex-1">
        <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
          <i className="fas fa-history text-emerald-400"></i>
          Recent Projects
        </h3>
        <div className="space-y-2">
          <div className="p-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition cursor-pointer group">
            <div className="flex justify-between items-start mb-2">
              <span className="text-sm text-slate-300 group-hover:text-slate-200">
                SaaS Dashboard
              </span>
              <i className="fas fa-ellipsis-v text-slate-600 text-xs opacity-0 group-hover:opacity-100"></i>
            </div>
            <span className="text-xs text-slate-500">2 hours ago</span>
          </div>
        </div>
      </div>

      <div className="p-6 border-t border-slate-700">
        <div className="bg-linear-to-b mb-19 from-purple-600/20 to-cyan-500/20 border border-purple-500/30 rounded-lg p-4">
          <CrownIcon className="text-amber-400 text-2xl mb-2" />
          <p className="text-sm text-slate-300 mb-3">Unlock Pro Features</p>
          <Button className="w-full bg-linear-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white py-2 rounded-lg font-semibold text-sm transition">
            Upgrade Now
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
