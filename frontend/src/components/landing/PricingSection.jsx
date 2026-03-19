import React from "react";
import { pricingPlans } from "../../assets/data.js";
import { Button } from "../common/button.jsx";

const PricingSection = () => {
  return (
    <section className="py-16 px-4 font-sans">
      <div className="max-w-6xl mx-auto text-center">
        {/* Header */}
        <div className="mb-12">
          <span className=" font-semibold tracking-wider text-sm uppercase">
            Pricing
          </span>
          <h2 className="text-4xl md:text-3xl font-bold ">
            Flexible Plans for Everyone
          </h2>
          <p className="text-zinc-900  text-lg">
            Choose the perfect plan for your needs
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-xl transition-all duration-300 ${
                plan.isPopular
                  ? "border-2 border-slate-900 shadow-xl scale-105 z-10"
                  : "border border-slate-600 shadow-sm"
              }`}
            >
              {/* Popular Badge */}
              {plan.isPopular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                  Popular
                </span>
              )}

              <div className="text-left">
                <h3 className="text-2xl font-bold text-slate-900">
                  {plan.name}
                </h3>
                <p className="text-slate-800 text-sm mt-1 mb-6">
                  {plan.description}
                </p>

                <div className="flex items-baseline mb-8">
                  <span className="text-4xl font-bold text-slate-900">
                    {plan.price !== "Custom" && "$"}
                    {plan.price}
                  </span>
                  {plan.price !== "Custom" && (
                    <span className="text-slate-800 ml-1 text-sm">/month</span>
                  )}
                </div>

                {/* Features List */}
                <ul className="space-y-4 mb-10">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm">
                      {feature.included ? (
                        <span className="text-slate-800 mr-3">✓</span>
                      ) : (
                        <span className="text-slate-800 mr-3">✕</span>
                      )}
                      <span
                        className={
                          feature.included ? "text-slate-800" : "text-slate-700"
                        }
                      >
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Button */}
                <Button
                  className={`w-full py-5 px-6 rounded-lg font-semibold transition-colors duration-200 ${
                    plan.isPopular
                      ? "bg-slate-900 text-white hover:bg-slate-800"
                      : "bg-white text-slate-900 border border-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {plan.buttonText}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
