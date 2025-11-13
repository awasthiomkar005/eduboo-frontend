import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import brainIcon from "@/assets/Course.svg";
import mathIcon from "@/assets/Course.svg";
import bookIcon from "@/assets/Course.svg";
import scienceIcon from "@/assets/Course.svg";
import historyIcon from "@/assets/Course.svg";
import artIcon from "@/assets/Course.svg";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const CATEGORY_ICONS = {
    brain: brainIcon,
    math: mathIcon,
    book: bookIcon,
    science: scienceIcon,
    history: historyIcon,
    art: artIcon,
    general: brainIcon
};

export const GRADIENT_COLORS = [
    "bg-gradient-to-br from-blue-500 via-purple-600 to-pink-500",
    "bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-500",
    "bg-gradient-to-br from-orange-500 via-red-500 to-pink-500",
    "bg-gradient-to-br from-violet-500 via-purple-600 to-indigo-500",
    "bg-gradient-to-br from-rose-500 via-pink-600 to-red-500",
    "bg-gradient-to-br from-amber-500 via-orange-500 to-red-500",
];
