import Image from "next/image";
import React from "react";

export default function WhyChooseUs() {
  const cards = [
    {
      title: "Privacy by Default",
      desc: "No hidden trackers, no central logs.",
    },
    {
      title: "Secure by Design",
      desc: "End-to-end encryption for peace of mind.",
    },
    {
      title: "Lightning Fast",
      desc: "Optimized for speed and performance.",
    },
    {
      title: "Always Available",
      desc: "Reliable infrastructure with 99.9% uptime.",
    },
  ];

  const loopCards = [...cards, ...cards]; // duplicate for infinite loop

  return (
    <div
      style={{ backgroundImage: `url(/carousel-bg.png)` }}
      className="bg-black bg-cover bg-center bg-no-repeat py-[200px] overflow-hidden relative"
    >
      <h1 className="text-[#EAEAEA] text-[68px] leading-[110%] text-center">
        Why Veyra Stands Apart
      </h1>

      {/* Slider wrapper with gradient overlays */}
      <div className="mt-[56px] relative w-full overflow-hidden">
        {/* Gradient overlays */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-[450px] bg-gradient-to-r from-black to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-[450px] bg-gradient-to-l from-black to-transparent z-10" />

        {/* Sliding track */}
        <div className="flex animate-slide gap-0">
          {loopCards.map((card, i) => (
            <div
              key={i}
              className="p-6 w-[456px] h-[446px] flex-shrink-0 bg-cover bg-no-repeat bg-center"
              style={{ backgroundImage: "url(/card-bg.png)" }}
            >
              <div className="flex justify-center">
                <Image
                  src="/why-choose-us-sample.png"
                  height={304}
                  width={304}
                  alt=""
                />
              </div>
              <div className="mt-6">
                <h3 className="text-[32px] text-center text-[#EAEAEA] leading-[110%]">
                  {card.title}
                </h3>
                <div className="text-center mt-2 text-[#9A9A9A] text-[18px] leading-[150%]">
                  {card.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
