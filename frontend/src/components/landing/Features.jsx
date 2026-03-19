import React from "react";
import { All_Features } from "../../assets/data.js";

function Features() {
  return (
    <div
      id="Features"
      className="max-w-7xl w-full  mx-auto px-6 pt-11 pb-24 lg:px-8 lg:pt-12 lg:pb-32"
    >
      <div className="text-center  tracking-tight text-gray-900 sm:text-3xl ">
        <span className=" font-semibold tracking-wider text-sm uppercase">
          Powerful Features
        </span>
        <h2 className="text-4xl md:text-3xl font-bold ">Everything You Need</h2>
        <p className="text-zinc-900  text-lg">
          Packed with features to make UI design effortless and professional
        </p>
      </div>

      {/* Card */}
      <div className="flex flex-wrap justify-center gap-9 mt-9">
        {All_Features.map((feature) => {
          const IconNode = feature.icon;

          return (
            <div
              key={feature.name}
              className={`w-90 h-56 flex flex-col justify-between p-6 rounded-xl text-white ${feature.color} ${feature.borderColor} hover:scale-105 transition-transform`}
            >
              <div
                className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${feature.iconbg}`}
              >
                <IconNode className="w-6 h-6 text-white" />
              </div>

              <h3 className="text-xl font-bold mb-2">{feature.name}</h3>
              <p className="text-sm opacity-90">{feature.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Features;
