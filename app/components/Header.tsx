import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Header() {
  return (
    <div className="border-b border-b-[#1D1D1D]">
      <div className="max-w-[1416px] px-4 md:px-6 mx-auto">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-12">
            <Image src="/Logo.svg" height={20} width={86.34} alt="" />
            <div className="hidden md:flex items-center gap-4 text-[#9A9A9A]">
              <Link href="">
                <span className="text-[14px] leading-[110%]">Why Veyra</span>
              </Link>
              <Link href="">
                <span className="text-[14px] leading-[110%]">
                  Veyra Browser
                </span>
              </Link>
              <Link href="">
                <span className="text-[14px] leading-[110%]">Veyra Nodes</span>
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-3 md:gap-4 py-2">
            <Link href="">
              <Image src="/telegram.svg" height={20} width={20} alt="" />
            </Link>
            <Link href="">
              <Image src="/discord.svg" height={20} width={20} alt="" />
            </Link>
            <Link href="">
              <Image src="/twitter.svg" height={20} width={20} alt="" />
            </Link>
            <button className="text-[14px] md:text-[16px] leading-[150%] font-medium text-black px-4 py-1 bg-[#0CC3A4]">
              Read the Docs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
