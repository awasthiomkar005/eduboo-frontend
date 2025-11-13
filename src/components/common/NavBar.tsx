"use client";

import React, { useState, useEffect, useRef } from "react";
import Image, { StaticImageData } from "next/image";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { openSignupModal, openLoginModal } from "@/store/slices/modalSlice";
import board from "../../assets/board.svg";
import logo from "../../assets/logo.svg";
import Link from "next/link";
import { useLogout } from "@/store/hooks/useLogout";
import { Menu, User, X } from "lucide-react";

type ImageLike = string | StaticImageData;

export interface NavLink {
  label: string;
  href?: string;
}

interface NavbarProps {
  navLinks?: NavLink[];
  showDemoBadge?: boolean;
  snow?: ImageLike;
  className?: string;
}

const Navbar: React.FC<NavbarProps> = ({
  navLinks = [
    { label: "Demo Class", href: "#" },
    { label: "About Us", href: "/about" },
  ],
  showDemoBadge = true,
  className = "",
}) => {
  const dispatch = useAppDispatch();

  const handleSignupClick = () => dispatch(openSignupModal());
  const handleLoginClick = (e?: React.MouseEvent) => {
    e?.preventDefault();
    dispatch(openLoginModal());
  };

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const { logout } = useLogout();

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [menuOpen]);

  useEffect(() => {
    function onResize() {
      if (window.innerWidth >= 768) setMenuOpen(false);
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handleLogout = () => {
    logout("/");
  };

  // User profile dropdown state
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    }
    if (profileOpen) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [profileOpen]);

  return (
    <>
      <div className={`relative ${className}`}>
        {/* Main Navigation Bar */}
        <nav
          className="relative z-50 flex items-center justify-between px-6 lg:px-12 py-3 bg-[#f4fafc]"
          role="navigation"
          aria-label="Main navigation"
        >
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <Image
                src={logo}
                alt="Company Logo"
                width={120}
                height={60}
                className="cursor-pointer"
              />
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link, i) => (
              <a
                key={i}
                href={link.href ?? "#"}
                className="text-black text-sm flex items-center space-x-2"
              >
                {link.label === "Demo Class" && showDemoBadge && (
                  <span className="inline-block bg-[#C3F9E5] text-green text-[10px] font-normal px-2 py-0.5 rounded-full">
                    NEW
                  </span>
                )}
                <span>{link.label}</span>
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-3">
            {!isAuthenticated ? (
              <>
                <button
                  type="button"
                  className="text-[#1CA672] border border-[#1CA672] font-normal px-3 py-1 rounded-full text-[14px] md:px-4 md:text-[16px] cursor-pointer"
                  onClick={handleLoginClick}
                >
                  Login
                </button>
                <button
                  type="button"
                  className="text-white bg-black font-normal px-3 py-1 rounded-full transition-colors text-[14px] md:px-4 md:text-[16px] cursor-pointer"
                  onClick={handleSignupClick}
                >
                  Sign Up
                </button>
              </>
            ) : (
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center space-x-2 text-sm text-black cursor-pointer"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-[#1CA672] to-[#158c5c] rounded-full flex items-center justify-center text-white">
                    <User size={16} />
                  </div>
                  <span className="text-sm font-medium hidden lg:block">
                    {user?.full_name?.split(' ')[0]}
                  </span>
                </button>

                {profileOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 sm:w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-3 z-50 backdrop-blur-sm bg-white/95">
                    {/* User Info Section */}
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="text-sm font-semibold text-gray-900 truncate">
                        {user?.full_name}
                      </p>
                      <p className="text-xs text-gray-500 truncate mt-1">
                        {user?.email || ''}
                      </p>
                    </div>

                    {/* Menu Items */}
                    <div className="py-1">
                      <Link
                        href="/dashboard"
                        className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 group"
                        onClick={() => setProfileOpen(false)}
                      >
                        <svg className="w-4 h-4 mr-3 text-gray-400 group-hover:text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        Dashboard
                      </Link>

                      <button
                        onClick={() => {
                          handleLogout();
                          setProfileOpen(false);
                        }}
                        className="flex items-center w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 transition-all duration-200 group"
                      >
                        <svg className="w-4 h-4 mr-3 text-gray-400 group-hover:text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile controls */}
          <div className="md:hidden flex items-center" ref={menuRef}>
            <button
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((s) => !s)}
              className="p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            {menuOpen && (
              <div className="absolute right-4 top-full mt-2 w-48 bg-white rounded-lg shadow-lg py-3 z-50">
                <div className="flex flex-col px-3 space-y-2">
                  {navLinks.map((link, i) => (
                    <a
                      key={i}
                      href={link.href ?? "#"}
                      className="text-black text-sm py-1"
                      onClick={() => setMenuOpen(false)}
                    >
                      {link.label}
                    </a>
                  ))}

                  {/* Conditionally render auth buttons or user menu in mobile */}
                  {!isAuthenticated ? (
                    <div className="border-t pt-2">
                      <button
                        className="w-full text-black border border-[#1CA672] font-normal mb-2 px-3 py-1 rounded-full text-[14px] md:text-[16px]"
                        onClick={(e) => {
                          handleLoginClick(e);
                          setMenuOpen(false);
                        }}
                      >
                        Login
                      </button>
                      <button
                        className="w-full text-white bg-black font-normal px-3 py-1 rounded-full text-[14px] md:px-4 md:text-[16px]"
                        onClick={() => {
                          handleSignupClick();
                          setMenuOpen(false);
                        }}
                      >
                        Sign Up
                      </button>
                    </div>
                  ) : (
                    <div className="border-t pt-2">
                      <div className="px-2 py-2 border-b mb-2">
                        <p className="text-sm font-medium text-gray-900">
                          {user?.full_name}
                        </p>
                        <p className="text-sm text-gray-500 truncate">
                          {user?.email || ''}
                        </p>
                      </div>
                      <Link
                        href="/dashboard"
                        className="block w-full text-left text-black text-sm py-2 px-2 hover:bg-gray-100 rounded"
                        onClick={() => setMenuOpen(false)}
                      >
                        Dashboard
                      </Link>
                      <button
                        onClick={() => {
                          handleLogout();
                          setMenuOpen(false);
                        }}
                        className="block w-full text-left text-black text-sm py-2 px-2 hover:bg-gray-100 rounded"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Snow drip effect below navbar */}
        <div
          className="absolute left-0 right-0 w-full h-12 sm:h-16 md:h-36 bg-cover bg-center z-40 pointer-events-none lg:-mt-[1.5]"
          style={{
            backgroundImage: `url(${board.src})`,
            backgroundRepeat: "repeat-x",
            top: '100%',
            marginTop: '-1.5px',
            transform: 'translateZ(0)',
            WebkitBackfaceVisibility: 'hidden',
            backfaceVisibility: 'hidden'
          }}
          aria-hidden
        />
      </div>
    </>
  );
};

export default Navbar;