import { TemplatesData } from "../../assets/data.js";
import { Button } from "../common/button.jsx";

export default function TemplatesSection() {
  return (
    <div className="max-w-7xl w-full text-center mx-auto px-6 pt-11 pb-24 lg:px-8 lg:pt-12 lg:pb-32">
      {/* Header */}
      <div className="mb-16">
        <span className=" font-semibold tracking-wider text-sm uppercase">
          Templates
        </span>
        <h2 className="text-4xl md:text-3xl font-bold ">
          Start with Pre-built Templates
        </h2>
        <p className="text-zinc-900  text-lg">
          Choose from hundreds of professionally designed templates
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {TemplatesData.map((item) => (
          <div
            key={item.id}
            className={`rounded-2xl border-2  ${item.border} overflow-hidden bg-[#111827] flex flex-col`}
          >
            {/* Top Placeholder Image Area */}
            <div
              className={`h-48 w-full hover:scale-110 transition-all overflow-hidden`}
            >
              <img className="w-full  object-fill" src={item.image} alt="" />
            </div>

            {/* Bottom Info Area */}
            <div className="p-6 text-left flex-grow">
              <h3 className="text-xl font-bold text-white">{item.name}</h3>
              <p className="text-gray-400 mt-2 mb-6">{item.description}</p>

              <Button
                className={`w-full py-3 rounded-lg text-white font-medium transition-all shadow-lg ${item.buttonColor}`}
              >
                Use Template
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
