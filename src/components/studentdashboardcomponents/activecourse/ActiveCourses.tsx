"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import activeCourseBook from "@/assets/activecoursebook.svg";
import type {
  ActiveCoursesProps,
  CourseData,
  PurchasedCourseDto,
  PurchasedCoursesResponse,
  CourseIcon,
} from "@/lib/types/index";
import { useRouter } from "next/navigation";

/* Appearance mapping */
const difficultyColorMap: Record<string, string> = {
  beginner: "#3BA0B7",
  intermediate: "#B98E3B",
  expert: "#E94D05",
  advanced:"#E94D02"
};

/* Helper: map DTO -> CourseData */
function mapPurchasedCourseToCourseData(dto: PurchasedCourseDto): CourseData {
  const difficulty = (dto.difficulty ?? "").toLowerCase();
  const bgColor = difficultyColorMap[difficulty] ?? difficultyColorMap["beginner"];
  const badge = difficulty ? difficulty[0].toUpperCase() + difficulty.slice(1) : undefined;

  return {
    id: dto.course_id,
    title: dto.course_name?.trim() ?? "Untitled",
    type: "course",
    badge,
    subtitle: dto.course_description ?? "",
    lessons: dto.course_duration ?? "",
    progress: 0,
    progressLabel: "0% completed",
    bgColor,
    icon: (dto.course_image ?? activeCourseBook) as CourseIcon,
  };
}

/* Component */
export default function ActiveCourses({
  className = "",
  courses: initialCourses,
  title = "Active Live Courses 🎯",
}: ActiveCoursesProps) {
  const router = useRouter();
  const [courses, setCourses] = useState<CourseData[]>(initialCourses ?? []);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const handleAddCourse = () => {
    router.push("/categories");
  };

  const handleNext = () => {
    if (courses.length <= 2) return;
    setCurrentIndex((prev) => (prev + 2 >= courses.length ? 0 : prev + 2));
  };

  const handlePrev = () => {
    if (courses.length <= 2) return;
    setCurrentIndex((prev) => (prev - 2 < 0 ? Math.max(0, courses.length - 2) : prev - 2));
  };

  const visibleCourses = courses.slice(currentIndex, currentIndex + 2);

  // Ensure we always show exactly 2 cards
  const displayCourses = [...visibleCourses];
  while (displayCourses.length < 2) {
    displayCourses.push({
      id: `empty-${displayCourses.length}`,
      title: "No Course",
      type: "course",
      subtitle: "",
      lessons: "",
      progress: 0,
      progressLabel: "",
      bgColor: "#F5F5F7",
      icon: activeCourseBook,
    });
  }

  useEffect(() => {
    let mounted = true;

    async function fetchPurchasedCourses(): Promise<void> {
      setLoading(true);
      setErrorMessage(null);

      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/courses/getPurchasedCourses`, {
          method: "GET",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const json = (await response.json()) as PurchasedCoursesResponse;

        if (!json.success || !Array.isArray(json.data)) {
          throw new Error("Invalid response shape from courses API");
        }

        const dedupeMap = new Map<string, PurchasedCourseDto>();
        for (const dto of json.data) {
          if (!dedupeMap.has(dto.course_id)) dedupeMap.set(dto.course_id, dto);
        }
        const uniqueDtos: PurchasedCourseDto[] = Array.from(dedupeMap.values());

        const mappedCourses: CourseData[] = uniqueDtos.map(mapPurchasedCourseToCourseData);

        if (mounted) {
          setCourses(mappedCourses);
          setCurrentIndex(0);
        }
      } catch (err: unknown) {
        const msg =
          err instanceof Error ? err.message : "Unknown error while fetching purchased courses";
        if (mounted) setErrorMessage(msg);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchPurchasedCourses();

    return () => {
      mounted = false;
    };
  }, [initialCourses]);

  return (
    <Card className={`rounded-3xl bg-white p-5 shadow-xl border border-gray-100 scroll-smooth ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-900">{title}</h2>
        <Button
          onClick={handleAddCourse}
          variant="outline"
          size="sm"
          className="flex items-center gap-2 rounded-full border-gray-300 hover:bg-gray-50"
        >
          <Plus className="w-4 h-4" />
          Add Course
        </Button>
      </div>

      {loading ? (
        <div className="py-6 text-center text-gray-500">Loading courses…</div>
      ) : errorMessage ? (
        <div className="py-6 text-center text-red-600">Error: {errorMessage}</div>
      ) : (
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full bg-gray-100 hover:bg-gray-200 h-8 w-8 transition-colors"
            aria-label="Previous"
            onClick={handlePrev}
            disabled={courses.length <= 2}
          >
            <ChevronLeft className="w-4 h-4 text-gray-600" />
          </Button>

          <div className="flex-1 grid grid-cols-2 gap-3 min-h-[240px]">
            {displayCourses.map((course) => {
              const isEmpty = course.id.startsWith("empty-");
              const isReportPage = typeof window !== "undefined" && window.location.pathname.includes("/activeCourseReport");

              const handleCourseClick = (e: React.MouseEvent) => {
                e.preventDefault();
                if (isReportPage) {
                  router.push("/dashboard/report/attendance");
                } else {
                  router.push(`/dashboard/mycourse/activeCourse/${course.id}`);
                }
              };

              return (
                <div
                  key={course.id}
                  className={`rounded-2xl p-3 text-white relative overflow-hidden h-full flex flex-col transition-all duration-200 ${!isEmpty ? "cursor-pointer hover:scale-[1.02] hover:shadow-lg" : "bg-gray-50 border border-gray-200"
                    }`}
                  style={!isEmpty ? { backgroundColor: course.bgColor } : {}}
                  onClick={!isEmpty ? handleCourseClick : undefined}
                >
                  {isEmpty ? (
                    <div className="flex flex-col items-center justify-center h-full text-gray-400">
                      <div className="bg-gray-200 rounded-full p-2 mb-2">
                        <Plus className="w-5 h-5" />
                      </div>
                      <div className="text-xs font-medium text-center">
                        Click Add Course<br />to add here
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-bold text-base leading-tight line-clamp-2 truncate" title={course.title}>
                          {course.title}
                        </span>
                        <ChevronRight className="w-4 h-4 flex-shrink-0 ml-1" />
                      </div>

                      <div className="bg-white rounded-lg p-2 flex-1 flex flex-col">
                        {course.badge && (
                          <Badge
                            className="text-white text-xs font-semibold px-2 py-1 mb-1 w-fit inline-block rounded-md"
                            style={{ backgroundColor: course.bgColor }}
                          >
                            {course.badge}
                          </Badge>
                        )}
                        <div className="font-semibold text-gray-900 text-xs line-clamp-2 mb-1">
                          {course.subtitle}
                        </div>
                        <div className="text-xs text-gray-600">{course.lessons}</div>

                        <div className="flex items-center justify-center my-2 flex-1">
                          <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center p-1">
                            <Image
                              src={course.icon}
                              alt={course.title}
                              className="w-12 h-12 object-contain"
                              width={80}
                              height={80}
                              priority
                            />
                          </div>
                        </div>

                        <div className="mt-auto">
                          <div className="w-full h-1.5 bg-gray-200 rounded-full mb-1">
                            <div
                              className="h-1.5 rounded-full transition-all duration-300"
                              style={{
                                width: `${course.progress}%`,
                                backgroundColor: course.bgColor,
                              }}
                            />
                          </div>
                          <div className="text-xs font-medium text-right" style={{ color: course.bgColor }}>
                            {course.progressLabel}
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              );
            })}

          </div>

          <Button
            variant="ghost"
            size="icon"
            className="rounded-full bg-gray-100 hover:bg-gray-200 h-8 w-8 transition-colors"
            aria-label="Next"
            onClick={handleNext}
            disabled={courses.length <= 2}
          >
            <ChevronRight className="w-4 h-4 text-gray-600" />
          </Button>
        </div>
      )}
    </Card>
  );
}