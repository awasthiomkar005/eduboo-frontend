"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/solid";
import CourseCard, { Course } from "./courseCard";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import FilterPanel from "./FilterPanel";
import list from "../assets/list.svg";
import grid from "../assets/grid.svg";

// Redux imports
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchCourseCategories } from "../store/slices/courseCategoriesSlice";
import {
  fetchCourses,
  fetchCoursesByCountry,
} from "../store/slices/coursesSlice";

/* ----------------------
Types
---------------------- */
interface Filters {
  courseTypes: string[];
  categories: string[];
  level: string;
  age: string;
}

type LocalCourse = Course & {
  categoryId?: string;
  type?: string;
  course_id?: string;
  age?: string;
  level?: string;
  students?: string;
  duration?: string;
  image?: string;
};

const categoryEmojis: Record<string, string> = {};

// Course type mapping: backend values to filter display values
const COURSE_TYPE_MAP: Record<string, string> = {
  "one_to_one": "1 on 1 Class",
  "one_to_many": "Group Class",
  "recorded": "Tutorial",
};

// Normalize course type from backend to filter value
const normalizeCourseType = (courseType: string | undefined): string => {
  if (!courseType) return "Tutorial";
  const normalized = courseType.toLowerCase().trim();
  return COURSE_TYPE_MAP[normalized] || "Tutorial";
};

/* ----------------------
Loading & Error Components
---------------------- */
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
      Unable to Load Courses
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

/* ----------------------
Component
---------------------- */
interface CategoryProps {
  selectedCategoryId?: string | null;
}

const Category: React.FC<CategoryProps> = ({ selectedCategoryId }) => {
  const [filters, setFilters] = useState<Filters>({
    courseTypes: [],
    categories: [],
    level: "",
    age: "All",
  });
  const [levelIndex, setLevelIndex] = useState<number | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const mobilePanelRef = useRef<HTMLDivElement | null>(null);
  const [sortOrder, setSortOrder] = useState<"price_asc" | "price_desc">(
    "price_asc"
  );
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Redux state
  const dispatch = useAppDispatch();
  const {
    courses: reduxCourses,
    loading: coursesLoading,
    error: coursesError,
  } = useAppSelector((state) => state.courses);

  const [country, setCountry] = useState<string>("India");

  useEffect(() => {
    // Fetch categories and courses using Redux
    const fetchCountry = async () => {
      try {
        const res = await fetch("https://ipapi.co/json/");
        const data = await res.json();
        setCountry(data.country_name || "India");
      } catch (error) {
        console.error("Error fetching country:", error);
      }
    };

    fetchCountry();
    dispatch(fetchCourseCategories());
  }, [dispatch]);

  useEffect(() => {
    if (!country) return;
    dispatch(fetchCoursesByCountry(country));
  }, [dispatch, country]);

  // Update category filter when selectedCategoryId changes
  useEffect(() => {
    if (selectedCategoryId) {
      setFilters(prev => ({
        ...prev,
        categories: [selectedCategoryId]
      }));
    }
  }, [selectedCategoryId]);

  // Transform Redux courses to LocalCourse format
  const courses: LocalCourse[] = useMemo(() => {
    if (!reduxCourses || !Array.isArray(reduxCourses)) return [];

    return reduxCourses.map((c) => {
      // Try new pricing structure first (pricing object), fallback to old countryPrices array
      let price = 0;
      
      if (c.pricing) {
        // New API structure with pricing object - show base price only
        price = c.pricing.base_price ?? 0;
      } else if (Array.isArray(c.countryPrices)) {
        // Old API structure with countryPrices array - show base price only
        const countryPrice = c.countryPrices.find(
          (cp) => cp.country_name === country && cp.price
        ) || c.countryPrices.find(
          (cp) => (cp.currency || "").toUpperCase() === "INR" && cp.price
        ) || c.countryPrices.find((cp) => cp.price);
        
        const priceObj = countryPrice?.price;
        price = priceObj?.base ?? 0;
      }

      const minAge = c.min_age ?? "";
      const maxAge = c.max_age ?? "";
      const ageLabel =
        minAge || maxAge
          ? `Age ${minAge}${minAge && maxAge ? "-" + maxAge : ""}`
          : "All";
      const level = c.difficulty?.trim() || "Beginner";

      const categoryName = c.category?.category_name ?? "Uncategorized";
      const imgRaw = c.course_image;
      const image =
        imgRaw && imgRaw.trim().toLowerCase() !== "null"
          ? imgRaw
          : categoryEmojis[categoryName] || "/api/placeholder/300/200";

      return {
        course_id: String(c.course_id || ""),
        title: c.course_name ?? "Untitled Course",
        description: c.course_description ?? c.course_content ?? "",
        price: Math.round(Number(price)),
        rating: Number(c.rating ?? 4.8),
        students: c.teacher_id ? "Live 1:1 Sessions" : "Self-paced",
        duration:
          c.course_duration ??
          (Array.isArray(c.modules) ? `${c.modules.length} modules` : "N/A"),
        age: ageLabel,
        level: level.charAt(0).toUpperCase() + level.slice(1),
        category: categoryName,
        categoryId: c.category?.category_id
          ? String(c.category.category_id)
          : c.category_id
          ? String(c.category_id)
          : undefined,
        type: normalizeCourseType(c.course_type),
        image,
      } as LocalCourse;
    });
  }, [reduxCourses]);

  const handleCourseTypeChange = (type: string) => {
    setFilters((prev) => ({
      ...prev,
      courseTypes: prev.courseTypes.includes(type) ? [] : [type],
    }));
  };

  const handleCategoryChange = (categoryId: string) => {
    setFilters((prev) => {
      if (prev.categories.includes(categoryId)) {
        return { ...prev, categories: [] };
      }
      return { ...prev, categories: [categoryId] };
    });
  };

  const handleAgeChange = (age: string) => {
    setFilters((prev) => ({ ...prev, age }));
  };

  const handleLevelChange = (level: string, idx: number | null) => {
    setLevelIndex(idx);
    setFilters((prev) => ({ ...prev, level }));
  };

  const clearFilters = () => {
    setFilters({ courseTypes: [], categories: [], level: "", age: "All" });
    setLevelIndex(null);
    setMobileFiltersOpen(false);
  };

  const toggleSortOrder = () => {
    setSortOrder((prev) => (prev === "price_asc" ? "price_desc" : "price_asc"));
  };

  const filteredCourses = useMemo(() => {
    const filtered = courses.filter((course) => {
      if (
        filters.courseTypes.length > 0 &&
        !filters.courseTypes.includes(course.type ?? "")
      ) {
        return false;
      }

      if (filters.categories.length > 0) {
        const cid = course.categoryId ?? "";
        if (!cid) return false;
        if (!filters.categories.includes(cid)) return false;
      }
      if (filters.level && course.level !== filters.level) return false;
      if (filters.age && filters.age !== "All") {
        if (!String(course.age ?? "").includes(filters.age)) return false;
      }
      return true;
    });

    const sorted = [...filtered].sort((a, b) =>
      sortOrder === "price_asc" ? a.price - b.price : b.price - a.price
    );
    return sorted;
  }, [courses, filters, sortOrder]);

  const sortLabel =
    sortOrder === "price_asc" ? "Price: low to high" : "Price: high to low";

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileFiltersOpen) setMobileFiltersOpen(false);
    };
    document.addEventListener("keydown", onKey);
    if (mobileFiltersOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.paddingRight = "0px";
    } else {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  }, [mobileFiltersOpen]);

  const LoadingSkeleton = () => (
    <div className="space-y-6">
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="w-full max-w-[400px] mx-auto flex flex-col bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden animate-pulse"
            >
              {/* Card Body Skeleton */}
              <div className="flex-1 flex flex-col p-3 sm:p-4">
                {/* Header Skeleton */}
                <div className="h-36 sm:h-40 bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl sm:rounded-2xl p-3 sm:p-4 relative">
                  {/* Level Badge Skeleton */}
                  <div className="absolute top-2 sm:top-3 left-2 sm:left-3 w-16 h-6 bg-gray-300 rounded-full"></div>

                  {/* Price Section Skeleton */}
                  <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4">
                    <div className="w-12 h-3 bg-gray-300 rounded mb-1"></div>
                    <div className="w-16 h-5 bg-gray-300 rounded"></div>
                  </div>

                  {/* Image Skeleton */}
                  <div className="absolute right-3 sm:right-4 bottom-3 sm:bottom-4 w-20 h-20 sm:w-24 sm:h-24 bg-gray-300 rounded-lg sm:rounded-xl"></div>
                </div>

                {/* Title and Description Skeleton */}
                <div className="flex-1 mt-3 sm:mt-4 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-full"></div>
                  <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                </div>

                {/* Buttons Skeleton */}
                <div className="mt-3 sm:mt-4 flex flex-col sm:flex-row gap-2 w-full">
                  <div className="w-full sm:flex-1 h-8 bg-gray-200 rounded-lg"></div>
                  <div className="w-full sm:flex-1 h-8 bg-gray-200 rounded-lg"></div>
                </div>
              </div>

              {/* Footer Skeleton */}
              <div className="px-2 py-1 sm:px-2">
                <div className="bg-gray-100 rounded-xl p-1 sm:p-4 border-t border-gray-200 w-full">
                  <div className="grid grid-cols-2 gap-2">
                    {[1, 2, 3, 4].map((icon) => (
                      <div key={icon} className="flex items-center gap-1">
                        <div className="w-4 h-4 bg-gray-300 rounded"></div>
                        <div className="h-3 bg-gray-300 rounded w-16"></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        // List View Skeletons
        <div className="space-y-6">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="w-full bg-white rounded-2xl shadow-lg border border-gray-100 p-5 sm:p-6 flex flex-col lg:flex-row gap-5 sm:gap-6 animate-pulse"
            >
              {/* Image Column Skeleton */}
              <div className="w-full lg:w-48 h-60 flex-shrink-0 rounded-2xl bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center relative">
                <div className="absolute top-3 left-3 w-16 h-6 bg-gray-300 rounded-full"></div>
                <div className="w-20 h-20 bg-gray-300 rounded-lg"></div>
              </div>

              {/* Content Column Skeleton */}
              <div className="flex-1 min-w-0 flex flex-col space-y-4">
                {/* Title and Description */}
                <div className="space-y-2">
                  <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-full"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                </div>

                {/* Features List Skeleton */}
                <div className="grid grid-cols-2 sm:grid-cols-2 gap-3">
                  {[1, 2, 3, 4].map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-gray-300 rounded"></div>
                      <div className="h-3 bg-gray-300 rounded w-20"></div>
                    </div>
                  ))}
                </div>

                {/* Price and Buttons Skeleton */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-auto">
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-8 bg-gray-200 rounded"></div>
                    <div className="w-16 h-6 bg-gray-200 rounded"></div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                    <div className="w-full sm:w-24 h-10 bg-gray-200 rounded-lg"></div>
                    <div className="w-full sm:w-28 h-10 bg-gray-200 rounded-lg"></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F4FAFC] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8">
          <div className="flex items-center gap-3 mb-4 lg:mb-0">
            <h1 className="text-2xl font-bold text-gray-900">
              Trending Courses
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <button
              className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-lg text-black bg-white shadow-sm border border-gray-200"
              onClick={() => setMobileFiltersOpen(true)}
            >
              <span className="font-medium text-base">Filters</span>
              <ChevronDownIcon
                className={`w-4 h-4 transition-transform ${
                  mobileFiltersOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <button
              onClick={toggleSortOrder}
              className="flex items-center space-x-2 text-base text-gray-600 hover:text-gray-800 focus:outline-none px-3 py-2 bg-white rounded-lg border border-gray-200"
            >
              <span>{sortLabel}</span>
              <ChevronDownIcon
                className={`w-4 h-4 transition-transform ${
                  sortOrder === "price_asc" ? "rotate-0" : "rotate-180"
                }`}
              />
            </button>

            <button
              onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
              className={`flex items-center justify-center p-2 rounded-md transition text-black ${
                viewMode === "grid" ? "bg-white" : "bg-white"
              } hover:bg-gray-100 border border-gray-200`}
              aria-label="Toggle view"
            >
              {viewMode === "grid" ? (
                <Image
                  src={list}
                  alt="grid icon"
                  width={16}
                  height={16}
                  className="rounded"
                />
              ) : (
                <Image
                  src={grid}
                  alt="grid icon"
                  width={16}
                  height={16}
                  className="rounded"
                />
              )}
            </button>
          </div>
        </div>

        {/* Main Content - Side by Side Columns */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Filters Sidebar - Hidden on mobile, shown on desktop */}
          <aside
            className="hidden lg:block w-full lg:w-80 xl:w-96 sticky top-6 self-start h-[calc(100vh-48px)] overflow-auto
[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <FilterPanel
              compact={false}
              filters={filters}
              onCourseTypeChange={handleCourseTypeChange}
              onCategoryChange={handleCategoryChange}
              onAgeChange={handleAgeChange}
              onLevelChange={handleLevelChange}
              onClearFilters={clearFilters}
              levelIndex={levelIndex}
            />
          </aside>

          {/* Courses Content */}
          <div className="flex-1 min-w-0">
            <AnimatePresence>
              {mobileFiltersOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="fixed inset-0 z-40 lg:hidden"
                  onClick={() => setMobileFiltersOpen(false)}
                >
                  <div className="absolute inset-0 bg-black/40" />
                  <motion.div
                    ref={mobilePanelRef}
                    onClick={(e) => e.stopPropagation()}
                    className="absolute inset-y-0 left-0 w-80 max-w-full bg-white overflow-y-auto
[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    initial={{ x: -320 }}
                    animate={{ x: 0 }}
                    exit={{ x: -320 }}
                    transition={{ duration: 0.2, ease: "easeInOut" }}
                  >
                    <FilterPanel
                      compact={true}
                      filters={filters}
                      onCourseTypeChange={handleCourseTypeChange}
                      onCategoryChange={handleCategoryChange}
                      onAgeChange={handleAgeChange}
                      onLevelChange={handleLevelChange}
                      onClearFilters={clearFilters}
                      onCloseFilters={() => setMobileFiltersOpen(false)}
                      levelIndex={levelIndex}
                    />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Courses Grid/List */}
            <div className="bg-[#F4FAFC] rounded-lg max-w-7xl mx-auto">
              {coursesLoading ? (
                <LoadingSkeleton />
              ) : coursesError ? (
                <ErrorState
                  message={coursesError}
                  onRetry={() => dispatch(fetchCourses())}
                />
              ) : filteredCourses.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-2xl border border-gray-200 mx-auto max-w-2xl">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    No Courses Found
                  </h3>
                  <p className="text-gray-600 mb-2 text-base">
                    We couldn&apos;t find any courses matching your criteria.
                  </p>
                  <p className="text-gray-500 text-sm mb-6">
                    Try adjusting your filters or search terms
                  </p>
                  <button
                    onClick={clearFilters}
                    className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition-colors inline-flex items-center gap-2 text-base"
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
                    Clear All Filters
                  </button>
                </div>
              ) : viewMode === "grid" ? (
                // Grid View - Courses
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  <AnimatePresence initial={false}>
                    {filteredCourses.map((course) => (
                      <motion.div
                        key={course.course_id}
                        layout
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.98 }}
                        transition={{
                          duration: 0.28,
                          ease: [0.2, 0.8, 0.2, 1],
                        }}
                        className="w-full flex justify-center"
                      >
                        <CourseCard course={course} variant="grid" />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              ) : (
                // List View - Courses
                <div className="space-y-6">
                  {filteredCourses.map((course) => (
                    <CourseCard
                      key={course.course_id}
                      course={course}
                      variant="list"
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Category;
