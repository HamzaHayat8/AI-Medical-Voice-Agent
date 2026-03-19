import React, { useState } from "react";

import Step1 from "../../components/layout/form/Step1";
import Step2 from "../../components/layout/form/Step2";
import Step3 from "../../components/layout/form/Step3";
import Layout from "../../components/layout/form/Layout";

function CreateUser() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
    Company: "",
    role: "",
  });

  const nextStep = () => {
    setStep((prev) => prev + 1);
  };

  const prevStep = () => {
    setStep((prev) => prev - 1);
  };

  const handleChange = async (e) => {
    e.preventDefault();

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <Layout>
      {/* Progress Steps Header */}
      <div className="flex items-center justify-center mb-10 w-full px-4">
        {/* Step 1: Active */}
        <div className="flex flex-col items-center relative">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold z-10
                ${step >= 1 ? "bg-indigo-600 text-white" : "border-2 border-slate-200 text-slate-400"}`}
          >
            1
          </div>
          <span className="absolute -bottom-7 text-[10px] font-bold text-indigo-600 uppercase tracking-wider">
            Account
          </span>
        </div>

        {/* Connector Line 1 */}
        <div className="flex-1 h-[2px] bg-slate-100 mx-2 mb-0"></div>

        {/* Step 2: Inactive */}
        <div className="flex flex-col items-center relative">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold z-10
             ${step >= 2 ? "bg-indigo-600 text-white" : "border-2 border-slate-200 text-slate-400"}`}
          >
            2
          </div>
          <span className="absolute -bottom-7 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            Details
          </span>
        </div>

        {/* Connector Line 2 */}
        <div className="flex-1 h-[2px] bg-slate-100 mx-2 mb-0"></div>

        {/* Step 3: Inactive */}
        <div className="flex flex-col items-center relative">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold z-10
              ${step >= 3 ? "bg-indigo-600 text-white" : "border-2 border-slate-200 text-slate-400"}`}
          >
            3
          </div>
          <span className="absolute -bottom-7 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            Confirm
          </span>
        </div>
      </div>

      {/* Title Section */}
      <div className="text-center mb-8 mt-4">
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
          Create Your Account
        </h1>
        <p className="text-slate-400 font-medium text-sm mt-1">
          Step {step} of 3 - Let's get started
        </p>
      </div>

      {step === 1 && (
        <Step1
          nextStep={nextStep}
          formData={formData}
          handleChange={handleChange}
        />
      )}

      {step === 2 && (
        <Step2
          nextStep={nextStep}
          prevStep={prevStep}
          formData={formData}
          handleChange={handleChange}
        />
      )}
      {step === 3 && <Step3 prevStep={prevStep} formData={formData} />}
    </Layout>
  );
}

export default CreateUser;
