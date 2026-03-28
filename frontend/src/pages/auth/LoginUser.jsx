import { Button } from "../../components/common/button";
import Layout from "../../components/layout/form/Layout";
import React, { useState } from "react";
import { Check } from "lucide-react";
import { useLoginUserMutation } from "../../features/auth/authApi";
import { toast } from "sonner";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

function LoginUser() {
  const navigate = useNavigate();
  const [loginUser, { isLoading }] = useLoginUserMutation();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = async (e) => {
    e.preventDefault();

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      await loginUser(formData).unwrap();
      toast.success("Login successful!", {
        duration: 3000,
        position: "top-right",
      });
      await navigate("/dashboard");
    } catch (error) {
      toast.error(error?.data?.message, {
        duration: 3000,
        position: "top-right",
      });
    }
  };

  return (
    <Layout>
      <h1 className="text-3xl  mb-8 mt-4 text-center font-extrabold text-slate-800 tracking-tight">
        Login Your Account
      </h1>

      <form className="space-y-5">
        {/* Email */}
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-500 text-xs font-bold uppercase tracking-wide ml-1">
            Email Address
          </label>
          <input
            type="email"
            onChange={handleChange}
            value={formData.email}
            name="email"
            placeholder="you@example.com"
            required
            className="w-full p-4 bg-slate-50 rounded-xl border border-slate-100 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-slate-700 placeholder-slate-400"
          />
          <p className="text-[11px] text-slate-400 ml-1 italic">
            We'll send you a verification link
          </p>
        </div>

        {/* Password */}
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-500 text-xs font-bold uppercase tracking-wide ml-1">
            Password
          </label>
          <input
            value={formData.password}
            onChange={handleChange}
            name="password"
            type="password"
            placeholder="•••••••"
            required
            className="w-full p-4 bg-slate-50 rounded-xl border border-slate-100 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-slate-700"
          />
          <p className="text-[11px] text-slate-400 ml-1">
            At least 8 characters with uppercase, lowercase, and numbers
          </p>
        </div>

        <Button
          disabled={isLoading}
          onClick={handleSubmit}
          className="w-full mt-4 py-6 bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all shadow-lg shadow-purple-200"
        >
          {!isLoading && <Check size={18} strokeWidth={3} />}
          {isLoading ? "Loading..." : "Login"}
        </Button>
      </form>
      <Link to="/signup">
        <p className="text-slate-400 text-sm mt-4 text-center">
          Don't have an account?{" "}
          <span className="text-indigo-500 hover:underline cursor-pointer">
            Sign up
          </span>
        </p>
      </Link>
    </Layout>
  );
}

export default LoginUser;
