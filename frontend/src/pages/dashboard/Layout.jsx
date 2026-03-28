import Sidebar from "../../components/layout/dashboard/Sidebar";
import Navebar from "../../components/layout/dashboard/Navebar";
import React from "react";

function Layout({ children }) {
  return (
    <div className="w-full bg-[#172133] overflow-y-scroll h-screen">
      <Navebar />
      <div className="flex justify-between">
        <Sidebar />
        {children}
      </div>
    </div>
  );
}

export default Layout;
