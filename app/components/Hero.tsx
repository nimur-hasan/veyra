import React from "react";
import MyRive from "./RiveComponent";
import Image from "next/image";

export default function Hero() {
  return (
    <div className="relative max-w-[1416px] mx-auto px-6 pb-20 overflow-hidden">
      {/* Background layer */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat blur-[13px]"
        style={{ backgroundImage: "url(/hero-bg.png)" }}
      ></div>

      {/* Content layer */}
      <div className="relative z-10">
        <div className="my-[142px] grid grid-cols-2 gap-6">
          <div>
            <h1 className="text-[94px] leading-[110%]">
              Welcome, to
              <br />
              the <span className="text-[#0CC3A4]">True Web</span>
            </h1>
            <p className="mt-2 text-[20px] leading-[150%]">
              Permanent domains. Decentralized hosting.
              <br />A browser that ties it all together
            </p>
            <button className="mt-[32px] p-2.5 bg-[#0CC3A4] text-black leading-[150%]">
              Read the Docs
            </button>
          </div>
          <div>
            <MyRive
              src="/animations/VeyraBrowser.riv"
              className="w-full aspect-[696/449]"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div>
            <h2 className="text-[28px] leading-[110%] text-[#EAEAEA]">
              Own Your Domain
            </h2>
            <p className="pr-20 mt-[7px] text-[18px] leading-[150%] text-[#9A9A9A]">
              Forget registrars, rent, and gatekeepers — your domain is yours,
              permanently.
            </p>
            <div className="flex items-center gap-2 py-2.5">
              <div className="font-medium leading-[150%] text-[#0CC3A4]">
                Read More
              </div>
              <Image src="/arrow_outward.svg" height={20} width={20} alt="" />
            </div>
          </div>
          <div>
            <h2 className="text-[28px] leading-[110%] text-[#EAEAEA]">
              Host Peer-to-Peer
            </h2>
            <p className="pr-20 mt-[7px] text-[18px] leading-[150%] text-[#9A9A9A]">
              Resilient hosting powered by a distributed network that survives
              takedowns.
            </p>
            <div className="flex items-center gap-2 py-2.5">
              <div className="font-medium leading-[150%] text-[#0CC3A4]">
                Read More
              </div>
              <Image src="/arrow_outward.svg" height={20} width={20} alt="" />
            </div>
          </div>
          <div>
            <h2 className="text-[28px] leading-[110%] text-[#EAEAEA]">
              Access Anywhere
            </h2>
            <p className="pr-20 mt-[7px] text-[18px] leading-[150%] text-[#9A9A9A]">
              Connect seamlessly through portals, mirrors, Tor, or the Veyra
              Browser.
            </p>
            <div className="flex items-center gap-2 py-2.5">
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
