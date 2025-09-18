import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Footer() {
  return (
    <div
      style={{ backgroundImage: `url(/footer-bg.png)` }}
      className="bg-no-repeat bg-cover bg-top"
    >
      <div className="max-w-[1416px] mx-auto px-6 py-20">
        <div className="flex md:flex-row flex-col justify-between">
          <div className="flex flex-col items-center md:block">
            <Image src="/Logo.svg" height={32} width={138.14} alt="" />
            <div className="mt-4 text-[#CCCCCC] leading-[110%]">
              ©2025 Veyra. All rights reserved
            </div>
          </div>

          <div className="flex md:flex-row flex-col gap-6 mt-10 md:mt-0">
            <div className="flex flex-col gap-6 w-full md:w-[291px]">
              <Link href="#">
                <div className="text-center md:text-left text-[#EAEAEA] text-[20px] leading-[110%]">
                  Docs
                </div>
              </Link>
              <Link href="#">
                <div className="text-center md:text-left text-[#EAEAEA] text-[20px] leading-[110%]">
                  Bulletproof Domains
                </div>
              </Link>
              <Link href="#">
                <div className="text-center md:text-left text-[#EAEAEA] text-[20px] leading-[110%]">
                  Decentralized Hostings
                </div>
              </Link>
            </div>
            <div className="hidden md:flex flex-col gap-6 w-[291px]">
              <Link href="#">
                <div className="text-[#EAEAEA] text-[20px] leading-[110%]">
                  Veyra Nodes
                </div>
              </Link>
              <Link href="#">
                <div className="text-[#EAEAEA] text-[20px] leading-[110%]">
                  Veyra Browser
                </div>
              </Link>
            </div>
            <div className="hidden md:flex flex-col gap-6 w-[91px]">
              <Link href="#">
                <div className="text-[#EAEAEA] text-[20px] leading-[110%]">
                  Twitter / X
                </div>
              </Link>
              <Link href="#">
                <div className="text-[#EAEAEA] text-[20px] leading-[110%]">
                  Telegram
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
