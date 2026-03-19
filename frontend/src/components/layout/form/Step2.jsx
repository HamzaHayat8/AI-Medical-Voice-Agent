import React from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Button } from "../../common/button";

function Step2({ nextStep, prevStep, formData, handleChange }) {
  return (
    <div>
      <form className="space-y-5">
        {/* Email */}
        <div className="flex  gap-1.5">
          <div>
            <label className="text-slate-500 text-xs font-bold uppercase tracking-wide ml-1">
              First Name
            </label>
            <input
              value={formData.firstName}
              onChange={handleChange}
              name="firstName"
              type="text"
              required
              placeholder="xyz"
              className="w-full p-4 bg-slate-50 rounded-xl border border-slate-100 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-slate-700 placeholder-slate-400"
            />
          </div>

          <div>
            <label className="text-slate-500 text-xs font-bold uppercase tracking-wide ml-1">
              Last Name
            </label>
            <input
              value={formData.lastName}
              onChange={handleChange}
              name="lastName"
              type="text"
              required
              placeholder="xyz"
              className="w-full p-4 bg-slate-50 rounded-xl border border-slate-100 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-slate-700 placeholder-slate-400"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-slate-500 text-xs font-bold uppercase tracking-wide ml-1">
            Company (Optional){" "}
          </label>
          <input
            value={formData.Company}
            name="Company"
            onChange={handleChange}
            type="text"
            placeholder="company name"
            className="w-full p-4 bg-slate-50 rounded-xl border border-slate-100 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-slate-700"
          />
        </div>

        {/* Confirm Password */}
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-500 text-xs font-bold uppercase tracking-wide ml-1">
            What's your role?
          </label>
          <select
            onChange={handleChange}
            name="role"
            required
            className="w-full p-4 bg-slate-50 rounded-xl border border-slate-100 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-slate-700"
          >
            {["UI/UX Designer", "Developer", "Product Manager", "Other"].map(
              (role) => (
                <option value={role}>{role}</option>
              ),
            )}
          </select>
        </div>

        {/* Gradient Action Button */}
        <div className="flex gap-3">
          <Button
            onClick={prevStep}
            className="flex-1 mt-4 py-6  text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all shadow-lg shadow-purple-200"
          >
            <ArrowLeft size={18} strokeWidth={3} /> Back
          </Button>
          <Button
            onClick={() => {
              if (formData.firstName && formData.lastName && formData.role) {
                nextStep();
              }
            }}
            className="flex-1 mt-4 py-6 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all shadow-lg shadow-purple-200"
          >
            Continue <ArrowRight size={18} strokeWidth={3} />
          </Button>
        </div>
      </form>
    </div>
  );
}

export default Step2;
