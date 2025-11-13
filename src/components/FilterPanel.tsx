"use client";

import React, { useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import tutorial from "../assets/tutorial.svg";
import group from "../assets/group.svg";
import onetone from "../assets/onetooneSession.svg";
import beginner from "../assets/Beginner.svg";
import intermediate from "../assets/Intermediate.svg";
import advance from "../assets/Advance.svg";
import expert from "../assets/Expert.svg";

// Redux imports
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchCourseCategories } from "../store/slices/courseCategoriesSlice";

/* ----------------------
Types
---------------------- */
interface Filters {
  courseTypes: string[];
  categories: string[];
  level: string;
  age: string;
}

interface Category {
  category_id: string;
  title: string;
  icon: string;
}

/* ----------------------
Constants
---------------------- */
const COURSE_TYPES = [
  { name: "1 on 1 Class", icon: "🎮", image: onetone },
  { name: "Group Class", icon: "💻", image: group },
  { name: "Tutorial", icon: "📚", image: tutorial, displayName: "Recorded" },
] as const;

const AGE_OPTIONS = ["All", "4-6", "6-8", "8-10", "10-12", "12+"] as const;

const LEVELS = [
  { key: "Beginner", image: beginner },
  { key: "Intermediate", image: intermediate },
  { key: "Advanced", image: advance },
  { key: "Expert", image: expert },
] as const;

// Helpers to map index <-> percent like in Payment
const INDEX_TO_PERCENT = [0, 33.33, 66.66, 100];
const PERCENT_TO_INDEX = (p: number) => {
  const levels = INDEX_TO_PERCENT;
  let closestIdx = 0;
  let minDiff = Infinity;
  levels.forEach((val, idx) => {
    const diff = Math.abs(val - p);
    if (diff < minDiff) {
      minDiff = diff;
      closestIdx = idx;
    }
  });
  return closestIdx;
};
const SNAP_PERCENT = (value: number) => {
  const levels = INDEX_TO_PERCENT;
  return levels.reduce((prev, curr) =>
    Math.abs(curr - value) < Math.abs(prev - value) ? curr : prev
  );
};

/* ----------------------
Component Props
---------------------- */
interface FilterPanelProps {
  compact?: boolean;
  filters: Filters;
  onCourseTypeChange: (type: string) => void;
  onCategoryChange: (categoryId: string) => void;
  onAgeChange: (age: string) => void;
  onLevelChange: (level: string, levelIndex: number | null) => void;
  onClearFilters: () => void;
  onCloseFilters?: () => void;
  levelIndex: number | null;
}

/* ----------------------
Component
---------------------- */
const FilterPanel: React.FC<FilterPanelProps> = ({
  compact,
  filters,
  onCourseTypeChange,
  onCategoryChange,
  onAgeChange,
  onLevelChange,
  onClearFilters,
  onCloseFilters,
  levelIndex,
}) => {
  const [ageDropdownOpen, setAgeDropdownOpen] = useState(false);

  // Redux state
  const dispatch = useAppDispatch();
  const {
    categories: categorieslist,
    isLoading: categoriesLoading,
    error: categoriesError,
  } = useAppSelector((state) => state.courseCategories);

  const handleAgeChange = (age: string) => {
    onAgeChange(age);
    setAgeDropdownOpen(false);
  };

  // Derive the slider percent from provided levelIndex (controlled via parent)
  const courseLevelPercent =
    levelIndex === null ? 0 : INDEX_TO_PERCENT[levelIndex];

  const setByPercent = (percent: number) => {
    const snapped = SNAP_PERCENT(percent);
    const idx = PERCENT_TO_INDEX(snapped);
    const label = LEVELS[idx].key;
    onLevelChange(label, idx);
  };

  return (
    <div className={`bg-white rounded-xl shadow-sm ${compact ? "p-4" : "p-6"}`}>
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm -mx-4 -mt-4 px-4 pt-4 pb-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={onClearFilters}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-red-600 hover:text-red-700 hover:bg-red-50 transition-all duration-200 border border-transparent hover:border-red-100 text-sm font-medium"
            >
              Clear All
            </button>
            {compact && (
              <button
                onClick={onCloseFilters}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 hover:text-gray-900 transition-all duration-200 text-sm font-medium"
              >
                Close
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Course Type */}
      <div className="py-4 ">
        <h3 className="font-semibold text-gray-900 mb-4 text-base">
          Course Type
        </h3>
        <div className="grid grid-cols-3 gap-3">
          {COURSE_TYPES.map((type) => (
            <button
              key={type.name}
              onClick={() => onCourseTypeChange(type.name)}
              className={`p-3 rounded-xl border-2 text-center transition-all duration-200 group cursor-pointer ${
                filters.courseTypes.includes(type.name)
                  ? "border-blue-500 bg-blue-50 shadow-sm scale-105"
                  : "border-gray-200 hover:border-blue-300 hover:shadow-sm"
              }`}
            >
              <div
                className={`w-10 h-10 mx-auto mb-2 rounded-lg flex items-center justify-center transition-colors ${
                  filters.courseTypes.includes(type.name)
                    ? "bg-blue-100"
                    : "bg-gray-100 group-hover:bg-blue-50"
                }`}
              >
                <Image
                  src={type.image}
                  alt={type.name}
                  width={36}
                  height={36}
                  className="object-contain"
                />
              </div>
              <div
                className={`text-xs font-medium px-1 text-center leading-tight break-words ${
                  filters.courseTypes.includes(type.name)
                    ? "text-blue-700"
                    : "text-gray-700 group-hover:text-gray-900"
                }`}
              >
                {'displayName' in type ? type.displayName : type.name}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Age */}
      <div className="py-4 ">
        <h3 className="font-semibold text-gray-900 mb-3 text-base">Age</h3>
        <div className="relative">
          <button
            onClick={() => setAgeDropdownOpen(!ageDropdownOpen)}
            className={`w-full px-4 py-3 bg-white border rounded-lg flex items-center justify-between transition-all duration-200 group cursor-pointer ${
              ageDropdownOpen
                ? "border-blue-500 shadow-sm ring-1 ring-blue-500/20"
                : "border-gray-300 hover:border-gray-400 hover:shadow-sm"
            }`}
          >
            <span
              className={`text-sm font-medium ${
                filters.age ? "text-gray-900" : "text-gray-500"
              }`}
            >
              {filters.age || "Select age"}
            </span>
            <ChevronDownIcon
              className={`w-4 h-4 transition-transform duration-200 ${
                ageDropdownOpen
                  ? "rotate-180 text-blue-600"
                  : "text-gray-400 group-hover:text-gray-600"
              }`}
            />
          </button>

          {ageDropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-10 overflow-hidden animate-in fade-in slide-in-from-top-1 duration-200">
              {AGE_OPTIONS.map((age, index) => (
                <button
                  key={age}
                  onClick={() => handleAgeChange(age)}
                  className={`w-full px-4 py-3 text-left text-sm transition-colors duration-150 hover:bg-gray-50/80 ${
                    filters.age === age
                      ? "bg-blue-50 text-blue-700 font-medium border-l-2 border-l-blue-500"
                      : "text-gray-700"
                  } ${index === 0 ? "rounded-t-lg" : ""} ${
                    index === AGE_OPTIONS.length - 1 ? "rounded-b-lg" : ""
                  }`}
                >
                  {age}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Course Level (Replaced with Payment-style UI) */}
      <div className="py-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base text-gray-900 font-semibold">
            Course Level
          </h3>
        </div>

        {/* Icon choices like Payment */}
        <div className="flex items-center justify-between mb-4 px-1">
          {LEVELS.map((item, i) => {
            const active = levelIndex === i;
            const handleClick = () => onLevelChange(item.key, i);
            return (
              <button
                key={item.key}
                onClick={handleClick}
                className="flex flex-col items-center cursor-pointer group"
                aria-pressed={active}
              >
                <div
                  className={`rounded-full flex items-center justify-center transition-all ${
                    active
                      ? "bg-emerald-100 ring-2 ring-emerald-200 shadow-sm scale-110 w-14 h-14"
                      : "bg-gray-50 group-hover:bg-gray-100 w-12 h-12"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.key}
                    width={item.key === "Expert" ? 28 : 24}
                    height={item.key === "Expert" ? 28 : 24}
                  />
                </div>
                <div
                  className={`mt-2 text-xs font-medium ${
                    active ? "text-emerald-700" : "text-gray-600"
                  }`}
                >
                  {item.key}
                </div>
              </button>
            );
          })}
        </div>

        {/* Slider UI ported from Payment (with snapping) */}
        <div className="relative h-6">
          <div className="absolute inset-0 flex items-center">
            <div className="h-2 w-full rounded-full bg-gray-200 overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${courseLevelPercent}%`,
                  background: "linear-gradient(to right, #06b6d4, #8be33a)",
                  transition: "width 160ms ease",
                }}
              />
            </div>
          </div>

          <div
            className="absolute top-[-1px] transform -translate-x-1/2"
            style={{ left: `${courseLevelPercent}%` }}
            aria-hidden
          >
            <div className="w-6 h-6 rounded-full bg-white shadow-md border border-gray-200" />
          </div>

          <input
            type="range"
            min={0}
            max={100}
            value={courseLevelPercent}
            onChange={(e) => setByPercent(Number(e.target.value))}
            className="absolute inset-0 w-full h-6 appearance-none bg-transparent pointer-events-auto cursor-pointer"
            aria-label="Course level"
            style={{ opacity: 0 }}
          />
        </div>
      </div>

      {/* Categories */}
      <div className="py-6">
        <h3 className="text-gray-900 mb-4 text-base font-semibold">
          Course Categories
        </h3>

        <div className="flex flex-col space-y-3">
          {categoriesLoading ? (
            <div className="space-y-3">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 p-3 bg-gray-50 animate-pulse rounded-lg"
                >
                  <div className="w-5 h-5 bg-gray-200 rounded flex-shrink-0" />
                  <div className="w-10 h-10 bg-gray-200 rounded-lg flex-shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-3 bg-gray-200 rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : categoriesError ? (
            <ErrorState
              message="Unable to load categories"
              onRetry={() => dispatch(fetchCourseCategories())}
            />
          ) : categorieslist.length === 0 ? (
            <EmptyState
              icon={
                <svg
                  className="w-8 h-8 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              }
              title="No categories found"
              description="Check back later for new categories"
            />
          ) : (
            [...categorieslist]
              .sort((a, b) => a.title.localeCompare(b.title))
              .map((cat: Category) => {
                const checked = filters.categories.includes(cat.category_id);
                const image = cat.icon || "📦";

                return (
                  <label
                    key={cat.category_id}
                    className={`flex items-center gap-4 p-0 transition-all duration-200 cursor-pointer group ${
                      checked
                        ? "bg-blue-50 border-blue-200 shadow-sm"
                        : "bg-white border-gray-200 hover:bg-gray-50 hover:border-gray-300"
                    }`}
                  >
                    <div
                      className={`relative flex-shrink-0 w-5 h-5 rounded border-2 transition-all duration-200 ${
                        checked
                          ? "bg-blue-600 border-blue-600"
                          : "bg-white border-gray-300 group-hover:border-gray-400"
                      }`}
                    >
                      {checked && (
                        <svg
                          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      )}
                    </div>

                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-200 ${
                          checked
                            ? "bg-blue-100"
                            : "bg-gray-100 group-hover:bg-gray-200"
                        }`}
                      >
                        <Image
                          src={image}
                          alt={cat.title}
                          width={25}
                          height={25}
                          className="object-contain flex-shrink-0"
                        />
                      </div>
                      <span
                        className={`text-sm font-medium truncate ${
                          checked ? "text-blue-900" : "text-gray-700"
                        }`}
                      >
                        {cat.title}
                      </span>
                    </div>

                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onCategoryChange(cat.category_id)}
                      className="absolute opacity-0 w-0 h-0"
                    />
                  </label>
                );
              })
          )}
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;

// ----------------------
// Local UI helpers used above
// ----------------------
const ErrorState = ({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) => (
  <div className="text-center py-12 bg-white rounded-2xl border border-gray-200 mx-auto max-w-2xl">
    <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
      <svg
        className="w-10 h-10 text-red-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    </div>
    <h3 className="text-xl font-semibold text-gray-900 mb-2">
      Unable to Load Categories
    </h3>
    <p className="text-gray-600 mb-6 max-w-md mx-auto">{message}</p>
    <button
      onClick={onRetry}
      className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-medium rounded-lg transition-colors inline-flex items-center gap-2"
    >
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
        />
      </svg>
      Try Again
    </button>
  </div>
);

const EmptyState = ({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) => (
  <div className="text-center py-8 bg-gray-50 rounded-xl border border-gray-200">
    <div className="flex flex-col items-center gap-2">
      {icon}
      <div className="text-gray-600 text-base font-medium">{title}</div>
      <div className="text-gray-500 text-sm">{description}</div>
    </div>
  </div>
);
