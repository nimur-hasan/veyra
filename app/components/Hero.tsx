import React from "react";
import MyRive from "./RiveComponent";
import Image from "next/image";

export default function Hero() {
  return (
    <div className="relative max-w-[1416px] mx-auto px-6 pb-20 overflow-hidden">
      {/* Background layer */}
      <div
        className="absolute inset-0 bg-contain md:bg-cover bg-top md:bg-center bg-no-repeat blur-[13px]"
        style={{ backgroundImage: "url(/hero-bg.png)" }}
      ></div>

      {/* Content layer */}
      <div className="relative z-10">
        <div className="md:my-[142px] flex flex-col-reverse md:grid grid-cols-2 md:gap-6">
          <div>
            <h1 className="text-[49px] text-center md:text-left md:text-[94px] leading-[110%]">
              Welcome, to
              <br />
              the <span className="text-[#0CC3A4]">True Web</span>
            </h1>
            <p className="mt-2 text-center md:text-left md:text-[20px] leading-[150%]">
              Permanent domains. Decentralized hosting.
              <br />A browser that ties it all together
            </p>
            <div className="flex justify-center md:justify-start">
              <button className=" mt-[32px] p-2.5 bg-[#0CC3A4] text-black font-medium leading-[150%]">
                Read the Docs
              </button>
            </div>
          </div>
          <div>
            <div className="hidden md:block">
              <MyRive
                src="/animations/header.riv"
                className="w-full aspect-[696/449]"
              />
            </div>
            <div className="md:hidden py-10">
              <MyRive
                src="/animations/header.riv"
                className="w-full aspect-[354/228]"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 mt-12 md:mt-0 md:grid-cols-3 gap-6">
          <div>
            <h2 className="text-[28px] md:text-left text-center leading-[110%] text-[#EAEAEA]">
              Own Your Domain
            </h2>
            <p className="md:text-left text-center md:pr-20 mt-[7px] text-[18px] leading-[150%] text-[#9A9A9A]">
              Forget registrars, rent, and gatekeepers — your domain is yours,
              permanently.
            </p>
            <div className="flex justify-center md:justify-start items-center gap-2 py-2.5">
              <div className="font-medium leading-[150%] text-[#0CC3A4]">
                Read More
              </div>
              <Image src="/arrow_outward.svg" height={20} width={20} alt="" />
            </div>
          </div>
          <div>
            <h2 className="md:text-left text-center text-[28px] leading-[110%] text-[#EAEAEA]">
              Host Peer-to-Peer
            </h2>
            <p className="md:text-left text-center md:pr-20 mt-[7px] text-[18px] leading-[150%] text-[#9A9A9A]">
              Resilient hosting powered by a distributed network that survives
              takedowns.
            </p>
            <div className="flex justify-center md:justify-start items-center gap-2 py-2.5">
              <div className="font-medium leading-[150%] text-[#0CC3A4]">
                Read More
              </div>
              <Image src="/arrow_outward.svg" height={20} width={20} alt="" />
            </div>
          </div>
          <div>
            <h2 className="md:text-left text-center text-[28px] leading-[110%] text-[#EAEAEA]">
              Access Anywhere
            </h2>
            <p className="md:text-left text-center md:pr-20 mt-[7px] text-[18px] leading-[150%] text-[#9A9A9A]">
              Connect seamlessly through portals, mirrors, Tor, or the Veyra
              Browser.
            </p>
            <div className="flex justify-center md:justify-start items-center gap-2 py-2.5">
              <div className="font-medium leading-[150%] text-[#0CC3A4]">
                Read More
              </div>
              <Image src="/arrow_outward.svg" height={20} width={20} alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
