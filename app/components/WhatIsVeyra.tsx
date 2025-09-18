import React from "react";

export default function WhatIsVeyra() {
  return (
    <div className="relative overflow-hidden">
      {/* Blurred background */}
      <div
        className="absolute inset-0 md:bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(/whatisveyrabg.png)`,
        //   filter: "blur(2.35px)",
        }}
      ></div>

      {/* Content */}
      <div className="relative py-20 max-w-[1416px] px-6 mx-auto">
        <div className="text-[20px] leading-[110%] text-[#222222]">
          What is Veyra?
        </div>
        <h2 className="mt-6 text-[32px] md:text-[51px] leading-[110%] text-[#222222]">
          Veyra Protocol is creating the true web — an internet where domains
          can’t be seized, sites can’t be silently shut down, and users are
          always connected.
        </h2>
      </div>
    </div>
  );
}
