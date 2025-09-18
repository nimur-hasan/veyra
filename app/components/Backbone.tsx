import Image from "next/image";
import React from "react";

export default function Backbone() {
  return (
    <div
      style={{ backgroundImage: `url(/backbone-bg.png)` }}
      className="py-[120px] md:py-[200px] bg-cover bg-center bg-no-repeat bg-[#EDEBEB] px-4 md:px-0"
    >
      <div className="flex flex-col items-center">
        <div className="text-[#222] leading-[110%] px-4 py-2 rounded-full bg-white">
          Backbone of hosting
        </div>
        <h1 className="mt-6 text-[32px] md:text-[68px] leading-[110%] text-[#222222]">
          Veyra Nodes
        </h1>
        <p className="text-center md:text-left mt-2 text-[18px] leading-[150%] text-[#222]">
          Anyone can run one, earn rewards, and help keep the network alive.
        </p>
      </div>
      <div className="mt-6 max-w-[1416px] mx-auto grid md:grid-cols-3 gap-6">
        <div className="">
          <div className="flex justify-center">
            <Image
              src="/backbon-card-sample.png"
              height={286}
              width={286}
              alt=""
            />
          </div>
          <div className="mt-6 text-[#222] text-[20px] md:text-[28px] leading-[110%] text-center">
            Stake VEY to
            <br />
            operate a node.
          </div>
        </div>
        <div className="">
          <div className="flex justify-center">
            <Image
              src="/backbon-card-sample.png"
              height={286}
              width={286}
              alt=""
            />
          </div>
          <div className="mt-6 text-[#222] text-[20px] md:text-[28px] leading-[110%] text-center">
            Stake VEY to
            <br />
            operate a node.
          </div>
        </div>
        <div className="">
          <div className="flex justify-center">
            <Image
              src="/backbon-card-sample.png"
              height={286}
              width={286}
              alt=""
            />
          </div>
          <div className="mt-6 text-[#222] text-[20px] md:text-[28px] leading-[110%] text-center">
            Stake VEY to
            <br />
            operate a node.
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-6">
        <button className="font-medium leading-[150%] text-black p-2.5 bg-[#0CC3A4]">
          Read the Docs
        </button>
      </div>
    </div>
  );
}
