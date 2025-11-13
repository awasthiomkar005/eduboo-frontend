import React from "react";
import Image from "next/image";
import DayStrick from "@/assets/daystreak.svg";
import StreakWeakFire1 from "@/assets/strickweakfire1.svg";
import StreakWeakFire2 from "@/assets/streakweakfire2.svg";

interface DayStreakCardProps {
  onViewMore: () => void;
}

const DayStreakCard: React.FC<DayStreakCardProps> = ({ onViewMore }) => {
  const daysOfWeek = [
    { day: "M", completed: true },
    { day: "T", completed: true },
    { day: "W", completed: true },
    { day: "T", completed: true },
    { day: "F", completed: false },
    { day: "S", completed: false },
    { day: "S", completed: false },
  ];

  return (
    <div className="flex-1 sm:flex-none sm:w-[260px] border border-[#E2E2E2] rounded-2xl bg-white shadow-[0_0_9.8px_0_rgba(0,0,0,0.06)] p-3 md:p-4">
      <div className="flex flex-col items-center gap-4 md:gap-5">
        {/* Fire Icon and Number */}
        <div className="flex flex-col items-center gap-0">
          <div className="relative w-[89px] h-[110px]">
            <Image
              src={DayStrick}
              alt="Fire streak"
              className="absolute bottom-[32%] right-[11%] w-[89px] h-[82px]"
            />
            <div
              className="absolute left-[34px] top-[47px] text-white"
              style={{
                WebkitTextStroke: "2px #ED5602",
                fontFamily: 'Lato, sans-serif',
                fontWeight: 800,
                fontSize: '36px',
                lineHeight: '160%',
                letterSpacing: '0',
              }}
            >
              8
            </div>
          </div>
          <span className="text-xs font-semibold text-[#ED5602] leading-[150%]">Day Streak</span>
        </div>

        {/* Week Days */}
        <div className="flex flex-col items-center gap-3 w-full">
          <div className="flex items-end gap-3 md:gap-4">
            {daysOfWeek.map((item, index) => (
              <div key={index} className="flex flex-col items-center gap-1.5">
                <span
                  className={`text-[10px] font-bold leading-[160%] ${item.completed ? "text-[#FF663C]" : "text-[#999]"
                    }`}
                >
                  {item.day}
                </span>
                {item.completed ? (
                  <Image
                    src={StreakWeakFire1}
                    alt="Day completed"
                    className="w-[15.564px] h-[16.979px]"
                  />
                ) : (
                  <Image
                    src={StreakWeakFire2}
                    alt="Day not completed"
                    className="w-[15.564px] h-[15.564px]"
                  />
                )}
              </div>
            ))}
          </div>
          <p className="text-[10px] text-[#666] text-center leading-[131%] max-w-[126px]">You&apos;re on fire!<br />Keep the streak alive!</p>
        </div>

        <button
          onClick={onViewMore}
          className="text-xs text-[#666] hover:text-[#333] underline decoration-[#ccc] hover:decoration-[#999] transition-all duration-200 font-medium px-2 py-1 rounded hover:bg-gray-50"
        >
          View More
        </button>
      </div>
    </div>
  );
};

export default DayStreakCard;