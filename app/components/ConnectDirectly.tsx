import Image from "next/image";
import React from "react";
import MyRive from "./RiveComponent";

export default function ConnectDirectly() {
  return (
    <div
      className="pt-[200px] bg-top bg-no-repeat px-4 md:px-0"
      style={{ backgroundImage: `url(/cta-bg.png)` }}
    >
      <div className="flex flex-col items-center">
        <div className="text-center md:text-left text-[#0CC3A4] leading-[110%] py-2 px-4 bg-[#031D18] rounded-full">
          Connect directly — fast, private, and censorship-resistant.
        </div>
        <div className="mt-6">
          <div className="text-center text-[#EAEAEA] text-[32px] md:text-[68px] leading-[110%]">
            Built on Chromium,
            <br />
            designed for the true web.
          </div>
        </div>
        <div className="mt-6">
          <button className="text-black leading-[150%] font-medium p-2.5 bg-[#0CC3A4]">
            Read the Docs
          </button>
        </div>
      </div>
      <div className="mb-20 md:mb-0 mt-20 md:mt-6 max-w-[1416px] mx-auto">
        <div className="grid md:grid-cols-4 gap-6">
          <div className="flex items-center">
            <div
              className="py-8 bg-contain bg-right"
              style={{ backgroundImage: `url(/left-bg.svg)` }}
            >
              <div className="text-[24px] text-center text-[#EAEAEA] leading-[110%] py-6">
                No extensions. No centralized DNS. No third-party gateways.
              </div>
            </div>
          </div>
          <div className="col-span-2">
            <div className="relative w-full aspect-[696/428]">
              <Image src="/center-bg.svg" fill alt="" />
              {/* <MyRive
                src="/animations/open_source.riv"
                className="w-full aspect-[696/449]"
              /> */}
            </div>
          </div>
          <div className="flex items-center">
            <div
              className="py-8 bg-contain bg-right"
              style={{ backgroundImage: `url(/right-bg.svg)` }}
            >
              <div className="text-[24px] text-[#EAEAEA] text-center leading-[110%] py-6">
                Native support for Veyra domains and hosting
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
