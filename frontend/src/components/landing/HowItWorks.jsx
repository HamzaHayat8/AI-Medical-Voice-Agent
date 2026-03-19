import { ProcessSteps } from "../../assets/data.js";

export default function HowItWorks() {
  console.log("3333", ProcessSteps);

  return (
    <section className="bg-[#0b1120] py-24 px-6 text-center">
      {/* Label & Header */}
      <div className="mb-16">
        <div className="flex items-center justify-center  text-white ">
          <span className="font-semibold tracking-wider text-sm  uppercase">
            How It Works
          </span>
        </div>
        <h2 className="text-4xl md:text-3xl text-white font-bold ">
          Simple 3-Step Process
        </h2>
        <p className="text-white  text-lg">
          From idea to design in just minutes
        </p>
      </div>

      {/* Steps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-7xl mx-auto">
        {ProcessSteps.map((step) => (
          <div key={step.id} className="flex flex-col items-center">
            {/* Animated Number Circle */}
            <div
              className={`w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-8 transition-transform hover:scale-110 ${step.numberBg}`}
            >
              {step.id}
            </div>

            {/* Text Content */}
            <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
            <p className="text-gray-400 leading-relaxed h-16">
              {step.description}
            </p>

            {/* Dark Placeholder Card */}
            {/* <div className="w-full h-48 bg-[#1e293b] overflow-hidden rounded-xl border border-white/5 shadow-inner">
              <img className="w-full  object-fill" src={step.image} alt="" />
            </div> */}
          </div>
        ))}
      </div>
    </section>
  );
}
