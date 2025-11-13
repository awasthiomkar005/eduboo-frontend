"use client";

import React, { useState } from "react";
import Image from "next/image";
import pic2 from "@/assets/herogirlsvg.svg";
import { Pencil } from "lucide-react";
import ManageProfile from "@/components/settings/ManageProfile";
import XPBreakdownPopup from "./XPBreakdownPopup";
import StreakPopup from "./StreakPopup";
import XPCard from "./XPCard";
import DayStreakCard from "./DayStreakCard";

const ProfileHeaderCard: React.FC = () => {
  const [isXpOpen, setIsXpOpen] = useState(false);
  const [isStreakOpen, setIsStreakOpen] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  return (
    <section className="relative w-full bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">
      {/* Layout matches image: left profile, then two right cards */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 lg:gap-8">
        {/* Profile Section (left) */}
        <div className="flex flex-col items-center lg:items-start gap-4">
          <div className="flex items-center gap-3 md:gap-4">
            <Image
              src={pic2}
              alt="Profile"
              width={120}
              height={120}
              className="w-20 h-20 md:w-24 md:h-24 lg:w-[120px] lg:h-[120px] bg-[#9CF7F6] rounded-full object-cover"
            />
            <div className="flex flex-col">
              <h1 className="text-[32px] font-bold text-[#333333] leading-[150%]" style={{ fontFamily: 'Lato, sans-serif', letterSpacing: '0%' }}>Garlic Potato</h1>
              <p className="text-[28px] font-medium text-[#666666] leading-[160%]" style={{ fontFamily: 'Lato, sans-serif', letterSpacing: '0%' }}>10th Grade</p>
            </div>
          </div>

          {/* Joining Date - Now properly positioned below profile info */}
          <div className="text-center lg:text-left">
            <span
              className="text-[16px] leading-[140%] text-[#999999] font-normal"
              style={{ fontFamily: 'Lato, sans-serif', letterSpacing: '0' }}
            >
              Joining Date: 24/10/2026
            </span>
          </div>

          {/* Manage Profile Button - Now properly positioned */}
          <button
            onClick={() => setShowPopup(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-black text-white rounded-full shadow-md hover:bg-neutral-800 transition-all"
          >
            <Pencil size={16} />
            <span>Manage Profile</span>
          </button>
        </div>

        {/* Cards Container (right) */}
        <div className="flex flex-col sm:flex-row gap-4 md:gap-6 w-full lg:w-auto">
          {/* XP Card Component */}
          <XPCard onViewMore={() => setIsXpOpen(true)} />

          {/* Day Streak Card Component */}
          <DayStreakCard onViewMore={() => setIsStreakOpen(true)} />
        </div>
      </div>

      {/* Manage Profile Popup */}
      {showPopup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm"
          onClick={() => setShowPopup(false)}
        >
          <div
            className="relative w-full max-w-2xl mx-4 bg-white rounded-3xl shadow-xl p-8 animate-fadeIn max-h-[85vh] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            onClick={(e) => e.stopPropagation()} 
          >
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-6 right-6 text-gray-500 hover:text-gray-700 text-xl z-10"
            >
              ✕
            </button>
            <ManageProfile />
          </div>
        </div>
      )}

      {/* Render popups */}
      <XPBreakdownPopup open={isXpOpen} onClose={() => setIsXpOpen(false)} />
      <StreakPopup open={isStreakOpen} onClose={() => setIsStreakOpen(false)} />
    </section>
  );
};

export default ProfileHeaderCard;