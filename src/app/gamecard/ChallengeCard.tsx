"use client";

import React from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface ChallengeCardProps {
  id: number;
  title: string;
  focus: string;
  category: string;
  difficulty: string;
  difficultyColor: string;
  difficultyBg: string;
  emoji: string;
  xp: number;
  rating: number;
  studentsCompleted: number;
  heroBg: string;
  heroImage?: StaticImageData;
  heroIcon?: React.ReactNode;
}

export default function ChallengeCard({
  id,
  title,
  focus,
  category,
  difficulty,
  difficultyColor,
  difficultyBg,
  emoji,
  xp,
  rating,
  studentsCompleted,
  heroBg,
  heroImage,
  heroIcon,
}: ChallengeCardProps) {
  const router = useRouter();
  
  const handleCardClick = () => {
    // Navigate to the game description page with the game ID
    router.push(`/game/${id}`);
  };
  return (
    <div 
      className="flex flex-col gap-[15px] p-[17px_15px] bg-white rounded-[26px] shadow-[0_0_1.783px_0_rgba(0,0,0,0.25)] cursor-pointer hover:shadow-md transition-shadow"
      onClick={handleCardClick}
    >
      <div
        className="relative w-full h-[186px] rounded-[18px] overflow-hidden p-3 flex justify-between items-start"
        style={{ background: heroBg }}
      >
        <div className="flex flex-col justify-between h-full z-10">
          <div className="flex px-[6px] py-[1px] justify-center items-center gap-[6px] rounded-[21px] bg-white/38"></div>
        </div>

        <div className="flex px-1.5 py-[3px] justify-center items-center gap-[9px] rounded-lg bg-[#FFF3C0] z-10">
          <span className="text-[#333] font-lato text-[14px] font-semibold leading-[140%]">
            ⭐ {rating.toFixed(1)}
          </span>
        </div>

        <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none">
          <div className="w-[140px] h-[140px] rounded-[12px] flex items-center justify-center bg-white/10 backdrop-blur-sm overflow-hidden">
            {heroImage ? (
              <Image
                src={heroImage}
                alt={title}
                width={120}
                height={120}
                className="object-contain"
                priority
              />
            ) : heroIcon ? (
              <div className="w-[120px] h-[120px] flex items-center justify-center">
                {heroIcon}
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <div className="flex h-6 justify-center items-center gap-[15px]">
          <span className="text-xl leading-none">{emoji}</span>

          <div className="flex px-2 py-[3px] justify-center items-center gap-[9px] rounded-lg bg-[rgba(210,210,210,0.40)]">
            <span className="text-[#333] font-lato text-[13px] font-semibold leading-[150%]">
              {category}
            </span>
          </div>

          <div
            className="flex px-2 py-[3px] justify-center items-center gap-[9px] rounded-lg"
            style={{ background: difficultyBg }}
          >
            <span
              className="font-lato text-[13px] font-semibold leading-[150%]"
              style={{ color: difficultyColor }}
            >
              {difficulty}
            </span>
          </div>
        </div>

        <div className="flex px-2 py-1 justify-center items-center gap-[10px] rounded-[10px] bg-[#F0B100]">
          <span className="text-[#333] font-lato text-xs font-normal leading-[150%]">
            🏆 {xp} XP
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-[5px]">
        <h3 className="text-[#333] font-lato text-xl font-semibold leading-[150%]">
          {title}
        </h3>
        <p className="text-[#666] font-lato text-base font-normal leading-[140%]">
          {focus}
        </p>
      </div>

      <p className="text-[#666] font-lato text-[13px] font-normal leading-[150%]">
        {studentsCompleted.toLocaleString()} students completed
      </p>

      {/* Link wraps the button for correct semantics */}
      <Link href={id === 2 ? "/wordwizard" : "/dashboard/gamedetails"} className="w-full">
        <div className="flex w-full h-10 px-[14px] py-[7px] justify-center items-center gap-[7px] rounded-2xl bg-black hover:bg-black/90 transition-colors cursor-pointer">
          <span className="text-white font-lato text-sm font-bold leading-[140%]">
            Play Now
          </span>
        </div>
      </Link>
    </div>
  );
}
