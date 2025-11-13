"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { setSelectedCourse, Course } from "@/store/slices/activeCourseSlice";
import lockIcon from "@/assets/lock.svg";
import Image from "next/image";

// Transformed types for our component
interface Topic {
  name: string;
  duration: string;
  isCompleted: boolean;
}

interface TransformedModule {
  title: string;
  duration: string;
  topics: Topic[];
  completedLessons?: number;
  totalLessons?: number;
  isCompleted?: boolean;
  isPreviousModuleCompleted?: boolean;
}

const CourseModule = () => {
  const [modules, setModules] = useState<TransformedModule[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const dispatch = useDispatch();
  const {
    courses,
    loading: reduxLoading,
    error: reduxError,
  } = useSelector((state: RootState) => state.activeCourse);

  const params = useParams();
  const courseIdFromUrl = params.courseId as string;

  // Set selected course based on URL parameter and transform modules
  useEffect(() => {
    // Don't process if courseId is not available yet
    if (!courseIdFromUrl) {
      setLoading(false);
      setError("Course ID not found in URL");
      return;
    }

    // If Redux is still loading, wait
    if (reduxLoading) {
      setLoading(true);
      return;
    }

    // If there's a Redux error
    if (reduxError) {
      setLoading(false);
      setError(reduxError);
      return;
    }

    // If no courses found in Redux
    if (!courses || courses.length === 0) {
      setLoading(false);
      setError("No purchased courses found");
      return;
    }

    // Find the specific course by courseId
    const foundCourse = courses.find(
      (course) => course.course_id === courseIdFromUrl
    );

    if (foundCourse) {
      console.log("✅ Found course:", foundCourse.course_name);
      // Set the selected course in Redux
      dispatch(setSelectedCourse(courseIdFromUrl));

      // Transform API data to match our component structure
      const transformedModules = transformApiDataToModules(foundCourse);
      setModules(transformedModules);
      setError(null);
    } else {
      console.log("❌ Course not found in purchased courses");
      setModules([]);
      setError("Course not found or you do not have access to this course");
    }

    setLoading(false);
  }, [courseIdFromUrl, courses, reduxLoading, reduxError, dispatch]);

  // Transform API response to our component's module structure
  const transformApiDataToModules = (course: Course): TransformedModule[] => {
    const allModules: TransformedModule[] = [];

    if (course.modules && course.modules.length > 0) {
      course.modules.forEach((module) => {
        // Convert chapters to topics
        const topics: Topic[] = module.chapters.map((chapter) => ({
          name: chapter.chapter_name,
          duration: `${module.duration} min`, // Using module duration for each chapter
          isCompleted: false, // You might want to get this from user progress API
        }));

        const transformedModule: TransformedModule = {
          title: module.module_title,
          duration: `${module.duration} min`,
          topics: topics,
        };

        allModules.push(transformedModule);
      });
    }

    // If no modules found in API, return empty array
    return allModules;
  };

  // Calculate completed lessons for each module and determine if module is completed
  const modulesWithLessons = modules.map((module, index) => {
    const completedLessons = module.topics.filter(
      (topic) => topic.isCompleted
    ).length;
    const totalLessons = module.topics.length;
    const isModuleCompleted = completedLessons === totalLessons;

    // Check if previous module exists and is completed
    const previousModule = index > 0 ? modules[index - 1] : null;
    const isPreviousModuleCompleted = previousModule
      ? previousModule.topics.filter((topic) => topic.isCompleted).length ===
        previousModule.topics.length
      : true; // First module is always accessible

    return {
      ...module,
      completedLessons,
      totalLessons,
      lessons: `${completedLessons}/${totalLessons}`,
      isCompleted: isModuleCompleted,
      isPreviousModuleCompleted,
    };
  });

  // Function to check if topic is accessible based on previous topic and previous module
  const isTopicAccessible = (
    currentModule: TransformedModule,
    currentModuleIndex: number,
    topics: Topic[],
    currentIndex: number
  ): boolean => {
    // First topic of first module is always accessible
    if (currentModuleIndex === 0 && currentIndex === 0) return true;

    // For first topic of subsequent modules, check if previous module is completed
    if (currentIndex === 0) {
      const previousModule = modulesWithLessons[currentModuleIndex - 1];
      return previousModule.isCompleted || false;
    }

    // For other topics, check if previous topic in the same module is completed
    return topics[currentIndex - 1].isCompleted;
  };

  // Use Redux loading state
  if (reduxLoading || loading) {
    return (
      <div className="font-sans w-full space-y-4 sm:space-y-6 lg:space-y-4 py-2 sm:py-2 lg:py-2 px-2 sm:px-0">
        <div className="bg-white rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-lg sm:shadow-xl border border-gray-200/60">
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-3 text-gray-600">
              Loading course modules...
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Use Redux error state or local error state
  if (reduxError || error) {
    return (
      <div className="font-sans w-full space-y-2 sm:space-y-2 lg:space-y-2 py-2 sm:py-2 lg:py-2 px-2 sm:px-0">
        <div className="bg-white rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-lg sm:shadow-xl border border-gray-200/60">
          <div className="flex items-center justify-center py-8 text-red-600">
            <span>Error: {reduxError || error}</span>
          </div>
        </div>
      </div>
    );
  }

  if (modulesWithLessons.length === 0) {
    return (
      <div className="font-sans w-full space-y-2 sm:space-y-2 lg:space-y-2 py-2 sm:py-2 lg:py-2 px-2 sm:px-0">
        <div className="bg-white rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-lg sm:shadow-xl border border-gray-200/60">
          <div className="flex items-center justify-center py-8 text-gray-600">
            <span>No modules found for this course.</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="font-sans w-full space-y-2 sm:space-y-2 lg:space-y-2 py-2 sm:py-2 lg:py-2 px-2 sm:px-0">
      {/* Modules List */}
      {modulesWithLessons.map((module, moduleIndex) => (
        <div
          key={moduleIndex}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 relative transition-all duration-300"
        >
          {/* Module Header */}
          <div className="flex flex-col sm:flex-row sm:items-start lg:items-center justify-between mb-4 sm:mb-6 gap-3 sm:gap-4 relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 lg:gap-4 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-6 bg-green-600 rounded-full"></div>
                <h3 className="text-gray-800 text-lg font-semibold">
                  {module.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-1 rounded-full border border-gray-200 whitespace-nowrap">
                  {module.lessons} lessons
                </span>
                {moduleIndex > 0 && !module.isPreviousModuleCompleted && (
                  <span className="text-xs font-medium bg-red-50 text-red-600 px-2 py-1 rounded-full border border-red-200 whitespace-nowrap">
                    Complete previous module
                  </span>
                )}
              </div>
            </div>

            {/* Module duration */}
            <div className="flex items-center gap-1 sm:gap-2 bg-blue-50 text-green-700 px-3 py-1.5 rounded-full">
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
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-sm font-medium whitespace-nowrap">
                {module.duration}
              </span>
            </div>
          </div>

          {/* Topics List - Compact Layout */}
          <div className="relative z-10">
            <div className="grid gap-2 sm:gap-3">
              {module.topics.map((topic, topicIndex) => {
                const isAccessible = isTopicAccessible(
                  module,
                  moduleIndex,
                  module.topics,
                  topicIndex
                );
                const isLocked = !topic.isCompleted && !isAccessible;

                return (
                  <div
                    key={topicIndex}
                    className={`relative flex items-center justify-between p-4 rounded-lg transition-all duration-300 cursor-pointer border-l-4 ${
                      topic.isCompleted
                        ? "bg-white border-l-green-500 border-t border-r border-b border-gray-200 shadow-sm"
                        : isLocked
                        ? "bg-gray-50 border-l-gray-300 border-t border-r border-b border-gray-200 cursor-not-allowed opacity-60"
                        : "bg-white border-l-green-500 border-t border-r border-b border-gray-200 hover:shadow-md hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div
                        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                          topic.isCompleted
                            ? "bg-green-100 text-green-600"
                            : isLocked
                            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                            : "bg-blue-100 text-green-600 group-hover:bg-blue-200"
                        }`}
                      >
                        {topic.isCompleted ? (
                          <svg
                            className="w-4 h-4"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        ) : isLocked ? (
                          <Image
                            src={lockIcon}
                            alt="Locked"
                            width={14}
                            height={14}
                            className="object-contain opacity-70"
                          />
                        ) : (
                          <svg
                            className="w-4 h-4 text-green-500"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col">
                          <span
                            className={`font-medium transition-colors duration-200 truncate text-base ${
                              topic.isCompleted
                                ? "text-gray-600 line-through"
                                : isLocked
                                ? "text-gray-400"
                                : "text-gray-800 group-hover:text-green-700"
                            }`}
                          >
                            {topic.name}
                            {isLocked &&
                              topicIndex === 0 &&
                              moduleIndex > 0 && (
                                <span className="text-xs text-gray-400 ml-1 hidden xs:inline">
                                  (Complete previous module)
                                </span>
                              )}
                            {isLocked && topicIndex > 0 && (
                              <span className="text-xs text-gray-400 ml-1 hidden xs:inline">
                                (Complete previous topic)
                              </span>
                            )}
                          </span>
                          {/* Time below topic name */}
                          <div className="flex items-center gap-2 mt-1">
                            <span
                              className={`text-sm font-medium flex items-center ${
                                topic.isCompleted
                                  ? "text-green-600"
                                  : isLocked
                                  ? "text-gray-400"
                                  : "text-gray-500 group-hover:text-green-600"
                              }`}
                            >
                              <svg
                                className={`w-4 h-4 mr-1 ${
                                  topic.isCompleted
                                    ? "text-green-500"
                                    : "text-gray-400"
                                }`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                              </svg>
                              {topic.duration}
                            </span>
                            {topic.isCompleted && (
                              <span className="text-xs font-medium bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                                Completed
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CourseModule;
