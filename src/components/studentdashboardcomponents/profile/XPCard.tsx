import React from "react";
import Image from "next/image";
import ExpIcon from "@/assets/exp.svg";

interface XPCardProps {
  onViewMore: () => void;
}

const XPCard: React.FC<XPCardProps> = ({ onViewMore }) => {
  return (
    <div className="relative flex-1 sm:flex-none sm:w-[260px] border border-[#E2E2E2] rounded-2xl bg-white shadow-[0_0_9.8px_0_rgba(0,0,0,0.06)] p-3 md:p-4 ">
      {/* Decorative big "EXP" behind content */}
      <div
        className="absolute top-3 left-3 pointer-events-none select-none font-vt323 text-[72px] leading-none text-transparent bg-clip-text -z-10 "
        style={{
          backgroundImage: "linear-gradient(90deg, rgba(0,30,255,0.12), rgba(0,229,168,0.12))",
          WebkitTextStroke: "0px transparent",
          opacity: 0.95,
          transform: "translateY(-6px)",
          letterSpacing: "-2px",
        }}
      >
        EXP
      </div>

      <div className="flex flex-col items-center gap-3 md:gap-4">
        {/* EXP Badge */}
        <div className="relative w-[104px] h-[127px]">
          <Image
            src={ExpIcon}
            alt="EXP"
            className="absolute top-[20%] left-0 w-[104px] h-auto"
            priority
          />
          <div
            className="absolute left-[11%] top-[48%] text-3xl font-extrabold text-white"
            style={{ WebkitTextStroke: "2px #001EFF" }}
          >
            2,500
          </div>
        </div>

        {/* Progress Section */}
        <div className="w-full space-y-3 pb-3 border-b border-transparent">
          <div className="flex justify-between items-center">
            <span className="text-sm font-semibold text-[#333]">Level 5</span>
            <span className="text-sm font-medium text-[#666]">2650 XP</span>
          </div>
          <div className="relative h-2 bg-[rgba(0,30,255,0.16)] rounded-xl overflow-hidden">
            <div className="absolute left-0 top-[-2px] h-3 bg-[#001EFF] rounded-[29px]" style={{ width: "55%" }} />
          </div>
          <p className="text-xs text-[#999] text-right leading-[150%]">123 XP left for level 6!</p>
        </div>

        {/* View More Button */}
        <button
          onClick={onViewMore}
          className="text-xs text-[#666] hover:text-[#333] underline hover:decoration-[#999] font-medium px-2 py-1 hover:bg-gray-50 rounded"
        >
          View More
        </button>
      </div>
    </div>
  );
};

export default XPCard;