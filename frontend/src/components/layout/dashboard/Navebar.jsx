import { useDispatch, useSelector } from "react-redux";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "../../common/dropdown-menu";
import { Bell, Search } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";
import { useLogoutUserMutation } from "../../../features/auth/authApi";
import { logout } from "../../../features/auth/authSlice";
import { toast } from "sonner";

function Navebar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const [logoutUser] = useLogoutUserMutation();

  const handleLogout = async () => {
    try {
      await logoutUser().unwrap();
      dispatch(logout());
      navigate("/login");
      toast.success("Logout successful!");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="bg-[#131B2D] p-5 flex items-center justify-between border-b-2 border-[#334155]">
      {/* Logo + Brand */}
      <div
        onClick={() => navigate("/dashboard")}
        className="flex items-center  gap-2 cursor-pointer"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-indigo-600 to-purple-600 text-white font-bold text-xl shadow-md">
          AI
        </div>
        <span className="text-xl font-bold tracking-tight text-white sm:text-2xl">
          UI Generator
        </span>
      </div>
      {/* Logo + Brand */}

      {/* Search Bar */}
      <div className="hidden md:flex items-center flex-1 mx-8">
        <div className="w-full relative">
          <input
            type="text"
            placeholder="Search templates, components..."
            className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition"
          />
          <Search className="fas fa-search absolute right-3 top-1/2 -translate-y-1/2 text-slate-500" />
        </div>
      </div>
      {/* Search Bar */}

      {/* Icon + Dropdown */}
      <div className="flex items-center gap-3">
        <div className="relative ">
          <div className=" absolute -top-1 right-0 flex items-center justify-center w-3 h-3 bg-red-400 rounded-full"></div>
          <Bell className="w-6 h-6 text-white" />
        </div>
        {/* ssss */}
        <DropdownMenu>
          <DropdownMenuTrigger className="cursor-pointer" asChild>
            <div className="w-9 h-9 text-center bg-[#1D293D] border-2 border-[#334155] rounded-full">
              <p className="mt-1 font-bold text-white">
                {" "}
                {user?.firstName.charAt(0).toUpperCase() +
                  user?.lastName.charAt(0).toUpperCase()}
              </p>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => navigate("/dashboard/profile")}>
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        {/* ssss */}
      </div>

      {/* Icon + Dropdown */}
    </div>
  );
}

export default Navebar;
