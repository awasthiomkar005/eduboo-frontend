"use client";

import React, { useEffect, useState } from "react";
import { Bell, Menu, X } from "lucide-react";
import { Card } from "@/components/ui/card";
import Image from "next/image";
import type { HeaderProps } from "@/lib/types/studentdashboard/types";
import notificationIcon from "@/assets/notificationnewimage.svg";
import logoutIcon from "@/assets/logoutimage.svg";
import dayStreakIcon from "@/assets/daystreak.svg";
import xpimage from "@/assets/xpimage.svg";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/authSlice";
import {
  selectCurrentPage,
  selectCurrentPageLabel,
} from "@/store/slices/dashboardSlice";
import { useLogout } from "@/store/hooks/useLogout";

export default function Header({ className = "" }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const user = useAppSelector(selectCurrentUser);
  const currentPage = useAppSelector(selectCurrentPage);
  const currentPageLabel = useAppSelector(selectCurrentPageLabel);
  const { logout } = useLogout();

  const handleLogout = () => {
    logout("/");
  };

  // Show greeting only on overview/dashboard page
  const isOverviewPage = currentPage === "overview";
  const headerText = isOverviewPage
    ? `Hi! ${user?.full_name},`
    : currentPageLabel;

  useEffect(() => {
    let scrollTimeout: NodeJS.Timeout;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Always show at top of page
      if (currentScrollY < 50) {
        setIsVisible(true);
        setLastScrollY(currentScrollY);
        return;
      }

      // Show when scrolling UP
      if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      }
      // Hide when scrolling DOWN
      else if (currentScrollY > lastScrollY) {
        setIsVisible(false);
      }

      setLastScrollY(currentScrollY);

      // Clear previous timeout
      clearTimeout(scrollTimeout);

      // Also show header after user stops scrolling (300ms)
      scrollTimeout = setTimeout(() => {
        setIsVisible(true);
      }, 300);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, [lastScrollY]);

  return (
    <Card
      className={`px-4 py-2 rounded-2xl border-none bg-white sticky top-0 z-50 transition-transform duration-800 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      } ${className}`}
    >
      <div className="flex items-center justify-between">
        {/* Desktop Greeting/Page Title */}
        <h1 className="hidden md:block text-[24px] font-semibold text-[#111]">
          {headerText}
        </h1>

        {/* Hamburger / Close Icon for Mobile */}
        <button
          className="md:hidden p-2 rounded-full hover:bg-gray-100"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? (
            <X className="w-6 h-6 text-[#100C08]" />
          ) : (
            <Menu className="w-6 h-6 text-[#100C08]" />
          )}
        </button>

        <div className="flex gap-4">
          <div
            className="rounded-[50px] flex px-3 py-2 items-center justify-center"
            style={{ background: "linear-gradient(90deg,#FFE100,#FF8800)" }}
            aria-label="Streak Days"
          >
            <div className="text-sm text-center font-bold text-white leading-none">
              500
            </div>
            <div className="">
              <Image
                src={dayStreakIcon}
                alt="Day Streak"
                className="w-5 h-5 mb-1 object-contain"
                priority
              />
            </div>
          </div>

          <div
            className="rounded-[50px] flex px-3 py-2 items-center justify-center"
            style={{ background: "linear-gradient(90deg,#5CB0FF,#005092)" }}
            aria-label="XP"
          >
            <div className="text-sm text-center font-bold text-white leading-none">
              10
            </div>
            <div className="">
              <Image
                src={xpimage}
                alt="XP"
                className="w-5 h-5 object-contain"
                priority
              />
            </div>
          </div>
        </div>

        {/* Desktop Controls */}
        <div className="hidden md:flex items-center gap-3">
          {/* Notifications */}
          <div className="flex items-center bg-[#F5F6FA] rounded-full px-2 py-2 relative">
            <Image
              src={notificationIcon}
              alt="Logout"
              className="w-8 h-8"
              priority
            />{" "}
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#DC3545] rounded-full" />
          </div>

          {/* Logout */}
          <div
            className="flex items-center bg-[#F5F6FA] rounded-full px-2 py-2 cursor-pointer"
            onClick={handleLogout}
          >
            <Image src={logoutIcon} alt="Logout" className="w-8 h-8" priority />
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileOpen && (
        <div className="mt-4 space-y-4 md:hidden">
          {/* Mobile Greeting/Page Title */}
          <h1 className="text-lg font-bold text-[#111]">{headerText}</h1>

          {/* Mobile Notifications */}
          <button className="flex items-center bg-[#F5F6FA] rounded-full px-3 py-2 w-full justify-between">
            <Bell className="w-5 h-5 text-[#100C08]" />
            <span className="w-2 h-2 bg-[#DC3545] rounded-full" />
            <span className="ml-auto text-sm text-[#100C08]">
              Notifications
            </span>
          </button>

          {/* Mobile Logout */}
          <button
            className="flex items-center bg-[#F5F6FA] rounded-full px-3 py-2 w-full justify-between"
            onClick={handleLogout}
          >
            <Image src={logoutIcon} alt="Logout" className="w-5 h-5" priority />
            <span className="ml-auto text-sm text-[#100C08]">Logout</span>
          </button>
        </div>
      )}
    </Card>
  );
}
