"use client";

import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { SidebarProps } from "@/lib/types/studentdashboard/types";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import pic2 from "@/assets/herogirlsvg.svg";
import logo from "@/assets/logo.svg";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/authSlice";
import { setCurrentPage, selectUserRole } from "@/store/slices/dashboardSlice";
import { getNavigationByRole } from "@/components/config/dashboardNavigation";

import side1 from "@/assets/side1.svg";
import side2 from "@/assets/side2.svg";
import side3 from "@/assets/side3.svg";
import side4 from "@/assets/side4.svg";
import side5 from "@/assets/side5.svg";
import side6 from "@/assets/side6.svg";
import side7 from "@/assets/side7.svg";
import side8 from "@/assets/side8.svg";
import side9 from "@/assets/side9.svg";

export default function Sidebar({ className = "" }: SidebarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectCurrentUser);
  const userRole = useAppSelector(selectUserRole);

  const navigationItems = getNavigationByRole(userRole);

  const sideImages = [
    side1,
    side2,
    side3,
    side4,
    side5,
    side6,
    side7,
    side8,
    side9,
  ];

  const handleNavigation = (path: string, label: string, id: string) => {
    // Update Redux state
    dispatch(setCurrentPage({ page: id, label }));
    // Navigate to the page
    router.push(path);
  };

  const isActive = (path: string) => {
    if (path === "/dashboard") {
      return pathname === "/dashboard";
    }

    const normalizedPath = path.replace(/\/$/, "");
    const normalizedPathname = pathname.replace(/\/$/, "");

    // Exact match
    if (normalizedPathname === normalizedPath) return true;

    // Child route match - pathname starts with path + '/'
    if (normalizedPathname.startsWith(normalizedPath + "/")) {
      return true;
    }

    return false;
  };

  // Set initial page on mount
  useEffect(() => {
    const currentNav = navigationItems.find((item) => isActive(item.path));
    if (currentNav) {
      dispatch(
        setCurrentPage({ page: currentNav.id, label: currentNav.label })
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, navigationItems, dispatch]);

  return (
    <aside
      className={`fixed left-3 top-2 bottom-1 w-[204px] bg-white rounded-[22px] p-2  gap-2 shadow-lg z-10 ${className}`}
    >
      {/* Logo */}
      <div className="flex justify-center">
        <div>
          <Image
            src={logo}
            alt="Profile"
            width={95}
            height={40}
            className="w-14 object-contain"
          />
        </div>
      </div>

      {/* Profile - Clickable */}
      <button
        onClick={() =>
          handleNavigation("/dashboard/profile", "Profile", "profile")
        }
        className="w-full flex flex-col items-center gap-2"
        aria-label="Open profile"
      >
        {/* Centering wrapper: makes sure the image always sits at the horizontal center */}
        <div className="relative flex items-center justify-center w-full mt-2">
          <Image
            src={pic2}
            alt="Profile"
            width={90}
            height={90}
            className="w-[90px] h-[90px] bg-gray-300 rounded-full object-cover"
          />
        </div>

        <div className="text-center w-full">
          <div className="font-bold text-lg text-[#333] truncate">
            {user?.full_name}
          </div>
          <div className="text-sm text-[#666] truncate">{user?.country}</div>
        </div>
      </button>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto overflow-hidden p-1">
        <ul className="flex flex-col gap-1">
          {navigationItems.map((item, idx) => {
            const active = isActive(item.path);
            const imgSrc = sideImages[idx % sideImages.length];

            return (
              <li key={item.id}>
                <Button
                  variant="ghost"
                  className={`flex items-center justify-between w-full px-2 py-2 rounded-lg hover:bg-gray-100 transition-colors relative cursor-pointer ${
                    active ? "bg-[rgba(28,166,114,0.12)]" : ""
                  }`}
                  onClick={() =>
                    handleNavigation(item.path, item.label, item.id)
                  }
                >
                  <div className="flex items-center gap-4 flex-1">
                    {/* Replaced SVG icon component with image */}
                    <div className="w-5 h-5 flex items-center justify-center">
                      <Image
                        src={imgSrc}
                        alt={`${item.label} icon`}
                        width={20}
                        height={20}
                        className={`${
                          active ? "" : "opacity-80"
                        } object-contain`}
                      />
                    </div>

                    <span
                      className={`text-[14px] ${
                        active ? "text-[#333] font-semibold" : "text-[#666]"
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>

                  {/* Badge */}
                  {item.badge && (
                    <Badge className="bg-red-500 text-white text-[8px] px-1.5 py-0.5 rounded-full min-w-4 h-4">
                      {item.badge}
                    </Badge>
                  )}

                  {/* Active indicator */}
                  {active && (
                    <div className="w-1 h-10 rounded-lg bg-[#1CA672] absolute right-0" />
                  )}
                </Button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
