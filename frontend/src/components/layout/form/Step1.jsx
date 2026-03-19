import React from "react";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "../../common/button";

function Step1({ nextStep, formData, handleChange }) {
  const passwordsMatch = formData.password === formData.confirmPassword;
  const isConfirmEmpty = formData.confirmPassword.length === 0;

  return (
    <div>
      {/* Form Fields */}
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

        {/* Confirm Password */}
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-500 text-xs font-bold uppercase tracking-wide ml-1">
            Confirm Password
          </label>
          <input
            value={formData.confirmPassword}
            onChange={handleChange}
            name="confirmPassword"
            type="password"
            required
            placeholder="••••••••"
            className={`w-full p-4 
            bg-slate-50 rounded-xl border border-slate-100
             focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10
              outline-none transition-all text-slate-700`}
          />
          {/* Visual Error Message */}
          {!passwordsMatch && !isConfirmEmpty && (
            <p className="text-red-500 text-xs mt-1 ml-2">
              Passwords do not match!
            </p>
          )}
        </div>

        {/* Checkbox */}
        <div className="flex items-start gap-3 py-2 cursor-pointer group">
          <input
            type="checkbox"
            className="mt-1 w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
            id="terms"
          />
          <label
            htmlFor="terms"
            className="text-sm text-slate-500 leading-tight cursor-pointer"
          >
            I agree to the{" "}
            <span className="text-indigo-600 font-semibold hover:underline">
              Terms of Service
            </span>{" "}
            and{" "}
            <span className="text-indigo-600 font-semibold hover:underline">
              Privacy Policy
            </span>
          </label>
        </div>

        {/* Gradient Action Button */}
        <Button
          onClick={() => {
            if (
              formData.email &&
              formData.password &&
              formData.confirmPassword
            ) {
              nextStep();
            }
          }}
          className="w-full mt-4 py-6 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all shadow-lg shadow-purple-200"
        >
          Next Step <ArrowRight size={18} strokeWidth={3} />
        </Button>
      </form>
    </div>
  );
}

export default Step1;
