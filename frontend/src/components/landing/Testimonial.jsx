import React from "react";
import { dummyTestimonialData } from "../../assets/data.js";
import CreateCard from "./Cards.jsx";

function Testimonial() {
  return (
    <div className="py-11 overflow-hidden text-center">
      <span className="font-semibold tracking-wider text-sm uppercase">
        Loved by Creators
      </span>
      <h2 className="text-4xl md:text-3xl font-bold ">
        Loved by Designers & Developers
      </h2>
      <p className="text-zinc-900  text-lg">
        See what our users have to say about AI UI Generator
      </p>
      <div className="marquee-row  w-full  relative">
        <div className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none"></div>
        <div className="marquee-inner flex transform-gpu min-w-[200%] pt-10 pb-5">
          {dummyTestimonialData.map((card, index) => (
            <CreateCard key={index} card={card} />
          ))}
        </div>
        <div className="absolute right-0 top-0 h-full w-20 md:w-40 z-10 pointer-events-none"></div>
      </div>
      <div className="marquee-row w-full  relative">
        <div className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none"></div>
        <div className="marquee-inner marquee-reverse flex transform-gpu min-w-[200%] pt-10 pb-5">
          {dummyTestimonialData.map((card, index) => (
            <CreateCard key={index} card={card} />
          ))}
        </div>
        <div className="absolute right-0 top-0 h-full w-20 md:w-40 z-10 pointer-events-none"></div>
      </div>
    </div>
  );
}

export default Testimonial;
