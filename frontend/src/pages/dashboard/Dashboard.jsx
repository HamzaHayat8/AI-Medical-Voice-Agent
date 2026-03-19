import Sidebar from "../../components/layout/dashboard/Sidebar";
import Navebar from "../../components/layout/dashboard/Navebar";
import React from "react";
import { useSelector } from "react-redux";
import Right_sidebar from "../../components/layout/dashboard/Right_sidebar";

function Dashboard() {
  const user = useSelector((state) => state.auth.user);

  return (
    <div className="w-full bg-[#172133] overflow-hidden h-screen">
      <Navebar />
      <div className="flex justify-between">
        <Sidebar />
        <Right_sidebar />
        {/* {user?.firstName + " " + user?.lastName}
      <p>{user?.email}</p>
      <p>{user?.role}</p> */}
      </div>
    </div>
  );
}

export default Dashboard;
