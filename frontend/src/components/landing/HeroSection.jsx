import React from "react";
import { Button } from "../common/button";

const HeroSection = () => {
  return (
    <section className="relative mx-auto max-w-7xl px-6 pt-16 pb-24 lg:px-8 lg:pt-24 lg:pb-32">
      <div className="flex flex-col items-center lg:flex-row lg:items-start lg:justify-between lg:gap-16">
        {/* Left content */}
        <div className="max-w-2xl text-center lg:text-left">
          {/* Powered by badge */}
          <div className="mb-8 inline-flex items-center gap-2.5 rounded-full bg-indigo-50 px-5 py-2 text-indigo-700">
            <span className="text-lg">✨</span>
            <span className="font-semibold">Powered by Advanced AI</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-5xl">
            Design UIs{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              with AI
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 text-xl leading-relaxed text-gray-600 md:text-1xl">
            Create stunning, responsive user interfaces in seconds. No design
            skills required. Just describe what you want and let AI bring it to
            life.
          </p>

          {/* CTA buttons */}
          <div className="mt-10 flex flex-col items-center gap-5 sm:flex-row sm:justify-center lg:justify-start">
            <Button className="group flex items-center gap-3 rounded-xl bg-indigo-600 px-8 py-7 text-lg font-semibold text-white shadow-lg shadow-indigo-200/50 transition-all hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-300/50 active:scale-[0.98]">
              Start Creating
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Button>

            <Button className="flex items-center gap-3 rounded-xl border border-gray-300 bg-white px-8 py-7 text-lg font-semibold text-gray-700 shadow-sm transition-all hover:border-gray-400 hover:bg-gray-50 active:scale-[0.98]">
              <span className="text-sm">▶</span>
              Watch Demo
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 flex flex-wrap justify-center gap-x-16 gap-y-8 lg:justify-start">
            <div className="text-center lg:text-left">
              <div className="text-4xl font-bold text-gray-900">50K+</div>
              <div className="mt-1.5 text-lg text-gray-600">Users Created</div>
            </div>
            <div className="text-center lg:text-left">
              <div className="text-4xl font-bold text-gray-900">100K+</div>
              <div className="mt-1.5 text-lg text-gray-600">Designs Made</div>
            </div>
            <div className="text-center lg:text-left">
              <div className="text-4xl font-bold text-gray-900">4.9 ★</div>
              <div className="mt-1.5 text-lg text-gray-600">Average Rating</div>
            </div>
          </div>
        </div>

        {/* Right side - mockup / preview area */}
        <div className=" mt-5 w-full max-w-md  aspect-[16/16] overflow-hidden">
          <div className="group flex h-full p-2">
            <img
              className="w-full group-hover:scale-105 group-hover:transition-all object-fill h-full"
              src="src\assets\hero.png"
              alt=""
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
