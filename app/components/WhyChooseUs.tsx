import Image from "next/image";
import React from "react";
import MyRive from "./RiveComponent";

export default function WhyChooseUs() {
  const cards = [
    {
      title: "Bulletproof Domains",
      desc: "Permanent, on-chain, and fully owned.",
      animation: "/animations/bulletproof_domains.riv",
    },
    {
      title: "Privacy by Default",
      desc: "End-to-end encryption for peace of mind.",
      animation: "/animations/privacy_by_default.riv",
    },
    {
      title: "Peer-to-Peer Hosting",
      desc: "Distributed network that stays online.",
      animation: "/animations/peer-to-peer_hosting.riv",
    },
    {
      title: "Veyra Browser",
      desc: "Native support, no extensions required.",
      animation: "/animations/veyra-browser.riv",
    },
  ];

  const loopCards = [...cards, ...cards]; // duplicate for infinite loop

  return (
    <div
      style={{ backgroundImage: `url(/carousel-bg.png)` }}
      className="bg-black bg-cover bg-center bg-no-repeat pt-[80px] md:pt-[200px] py-[120px] md:py-[200px] overflow-hidden relative"
    >
      <h1 className="text-[#EAEAEA] text-[32px] md:text-[68px] leading-[110%] text-center">
        Why Veyra Stands Apart
      </h1>

      {/* Slider wrapper with gradient overlays */}
      <div className="mt-[56px] relative w-full overflow-hidden">
        {/* Gradient overlays */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-10 md:w-[450px] bg-gradient-to-r from-black to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-10 md:w-[450px] bg-gradient-to-l from-black to-transparent z-10" />

        {/* Sliding track */}
        <div className="flex animate-slide gap-0">
          {loopCards.map((card, i) => (
            <div
              key={i}
              className="p-6 w-[185px] h-[326px] md:w-[456px] md:h-[446px] flex-shrink-0 bg-cover bg-left bg-no-repeat md:bg-center"
              style={{ backgroundImage: "url(/card-bg.png)" }}
            >
              <div className="flex justify-center">
                {/* <Image
                  src="/why-choose-us-sample.png"
                  height={304}
                  width={304}
                  alt=""
                /> */}
                <MyRive
                  src={card.animation}
                  className="w-[160px] h-[160px] md:w-[304px] md:h-[304px]"
                />
              </div>
              <div className="mt-6">
                <h3 className="text-[20px] md:text-[32px] text-center text-[#EAEAEA] leading-[110%]">
                  {card.title}
                </h3>
                <div className="text-center mt-2 text-[#9A9A9A] text-[14px] md:text-[18px] leading-[150%]">
                  {card.desc}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="md:hidden mt-4 px-6">
          <div className="grid grid-cols-2">
            <div className="h-12 flex justify-center items-center border border-[#0CC3A4]">
              <Image src="/left-arrow.svg" height={24} width={24} alt="" />
            </div>
            <div className="h-12 flex justify-center items-center border border-[#0CC3A4]">
              <Image src="/Right-arrow.svg" height={24} width={24} alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
