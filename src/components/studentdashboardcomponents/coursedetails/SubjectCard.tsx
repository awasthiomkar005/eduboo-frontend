"use client";

import React, { useEffect } from 'react';
import mathsSub from "@/assets/mathsSubject.svg";
import Teacher from "@/assets/teacher.svg"
import time from "@/assets/time.svg";
import Image from "next/image";
import { useParams, useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { 
  fetchPurchasedCourses, 
  setSelectedCourse
} from '@/store/slices/activeCourseSlice';
import { AppDispatch } from '@/store/store'; // Import AppDispatch type

const SubjectCard = () => {
  const dispatch = useDispatch<AppDispatch>(); // Add type to dispatch
  const { courses, selectedCourse, loading, error } = useSelector((state: RootState) => state.activeCourse);
  
  const params = useParams();
  const router = useRouter();
  const courseIdFromUrl = params.courseId as string;

  // Fetch all purchased courses on component mount
  useEffect(() => {
    console.log('🔄 Fetching purchased courses...');
    // Only fetch if we don't have courses and aren't already loading
    if (courses.length === 0 && !loading) {
      dispatch(fetchPurchasedCourses()); // Removed 'as any'
    }
  }, [dispatch, courses.length, loading]);

  // Set selected course based on URL parameter
  useEffect(() => {
    if (courses && courses.length > 0) {
      if (courseIdFromUrl) {
        const courseFromUrl = courses.find(course => course.course_id === courseIdFromUrl);
        
        if (courseFromUrl) {
          dispatch(setSelectedCourse(courseIdFromUrl));
        } else {
          // Redirect to first course if URL course not found
          router.replace(`/courses/${courses[0].course_id}`);
        }
      } else if (courses.length > 0 && !selectedCourse) {
        // If no course ID in URL and no selected course, set the first course as selected
        dispatch(setSelectedCourse(courses[0].course_id));
      }
    }
  }, [courses, courseIdFromUrl, dispatch, router, selectedCourse]);

  const completionPercentage = 0;

  if (loading) {
    return (
      <div className="font-sans w-full p-4 rounded-xl shadow-md border border-gray-200/60 bg-white">
        <div className="animate-pulse">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-shrink-0">
              <div className="w-20 h-20 lg:w-24 lg:h-24 bg-gray-300 rounded-lg"></div>
            </div>
            <div className="flex-1 space-y-3">
              <div className="h-6 bg-gray-300 rounded w-3/4"></div>
              <div className="flex gap-2">
                <div className="h-6 bg-gray-300 rounded w-20"></div>
                <div className="h-6 bg-gray-300 rounded w-16"></div>
              </div>
              <div className="h-4 bg-gray-300 rounded w-2/3"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="font-sans w-full p-4 rounded-xl shadow-md border border-gray-200/60 bg-white">
        <div className="text-center text-red-500 py-4">
          Error loading courses: {error}
        </div>
      </div>
    );
  }

  if (!courses || courses.length === 0) {
    return (
      <div className="font-sans w-full p-4 rounded-xl shadow-md border border-gray-200/60 bg-white">
        <div className="text-center text-gray-500 py-8">
          No purchased courses found. Please purchase a course to get started.
        </div>
      </div>
    );
  }

  if (!selectedCourse) {
    return (
      <div className="font-sans w-full p-4 rounded-xl shadow-md border border-gray-200/60 bg-white">
        <div className="text-center text-gray-500 py-8">
          Select a course to view details
        </div>
      </div>
    );
  }

  return (
    <div className="font-sans space-y-6">
      {/* Selected Course Details */}
      <div className="space-y-6">
        {/* Main Course Card */}
        <div className="p-4 rounded-xl shadow-md border border-gray-200/60 bg-white transition-all duration-300">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Image Section */}
            <div className="flex-shrink-0 flex justify-center lg:justify-start">
              <div className="relative w-20 h-20 lg:w-24 lg:h-24">
                <Image
                  src={selectedCourse.course_image || mathsSub}
                  alt={selectedCourse.course_name}
                  fill
                  className="object-contain rounded-lg"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = mathsSub;
                  }}
                />
              </div>
            </div>

            {/* Content Section */}
            <div className="flex-1 flex flex-col lg:flex-row gap-4">
              {/* Main Content */}
              <div className="flex-1 space-y-3">
                <h2 className="font-bold text-gray-900 text-lg lg:text-xl leading-tight">
                  {selectedCourse.course_name}
                </h2>

                <div className="flex flex-wrap gap-2">
                  <span className="relative bg-gradient-to-br from-[#1CA672] to-[#0A9C9D] rounded-full p-px">
                    <span className="block bg-white text-gray-700 font-semibold px-3 py-1.5 text-xs rounded-full">
                      {selectedCourse.difficulty ? selectedCourse.difficulty.charAt(0).toUpperCase() + selectedCourse.difficulty.slice(1) : 'Unknown'}
                    </span>
                  </span>
                  <span className="relative bg-gradient-to-br from-[#1CA672] to-[#0A9C9D] rounded-full p-px">
                    <span className="block bg-white text-gray-700 font-semibold px-3 py-1.5 text-xs rounded-full">
                      {selectedCourse.category?.category_name || 'General'}
                    </span>
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs lg:text-sm">
                  <div className="flex items-center gap-1.5">
                    <div className="relative w-4 h-4">
                      <Image
                        src={time}
                        alt="Duration icon"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <span className="text-gray-800 font-medium">Duration:</span>
                    <span className="text-gray-500 font-semibold">{selectedCourse.course_duration}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <div className="relative w-4 h-4">
                      <Image
                        src={Teacher}
                        alt="Teacher icon"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <span className="text-gray-800 font-medium">Teacher:</span>
                    <span className="text-gray-500 font-semibold">John</span>
                  </div>
                </div>
              </div>

              {/* Stats Section */}
              <div className="flex flex-col sm:flex-row lg:flex-col justify-between lg:justify-start gap-4 lg:gap-3 lg:text-right lg:items-end">
                <div className="text-center lg:text-right">
                  <div className="text-2xl lg:text-3xl font-bold text-gray-900 mb-0.5">
                    {completionPercentage}%
                  </div>
                  <div className="text-gray-600 text-xs font-medium">Completed</div>
                </div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
            <div
              className="h-2 rounded-full bg-gradient-to-r from-[#FFB300] to-[#FFE600] transition-all duration-500"
              style={{ width: `${completionPercentage}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubjectCard;