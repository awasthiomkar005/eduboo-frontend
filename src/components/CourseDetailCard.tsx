"use client";

import Image from "next/image";
import world from "@/assets/world.svg"
import defaultCourseImage from "@/assets/codeIconsvg.svg"
import certificate from "@/assets/certificate.svg"
import { Calendar, Clock, Users } from "lucide-react";

type Chapter = { index: number; title: string; description: string };
type Course = {
  title: string;
  tags: string[];
  chapters: Chapter[];
  price: { 
    currency: "INR"; 
    perClass: number; 
    monthly: number; 
    classesPerMonth: number;
    basePrice?: number;
    discountPercentage?: number;
  };
  image?: string;
  duration?: string;
  meetingType?: string;
  ageRange?: string;
};

export default function CourseDetailCard({
  course,
  onEnroll,
}: {
  course: Course;
  onEnroll: () => void;
}) {
  const { price } = course;

  const classesLabel = `Live 1:1 Classes`;

  return (
    <div className="max-w-[95%] sm:max-w-[90%] lg:max-w-7xl p-4 sm:p-6 bg-white rounded-2xl sm:rounded-3xl shadow-lg flex flex-col lg:flex-row gap-6 lg:gap-8 mx-auto">
      {/* Left Content */}
      <div className="flex-1 flex flex-col gap-6 lg:gap-8">
        {/* What will you learn section */}
        <div className="flex flex-col gap-4 sm:gap-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 text-center">
            What will you learn
          </h2>
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4">
            {course.tags.map((tag, index) => (
              <div
                key={index}
                className="group p-3 sm:p-4 rounded-lg sm:rounded-xl border border-gray-200 bg-white text-center hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 sm:gap-3 hover:border-gray-300 hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-center gap-2 sm:gap-3 text-gray-900">
                  <Image
                    src={world}
                    alt={`${tag} icon`}
                    className="w-4 h-6 sm:w-5 sm:h-5 md:w-6 md:h-6 object-contain transition-transform duration-300 group-hover:scale-110"
                  />
                  <span className="text-xs sm:text-sm font-medium whitespace-nowrap">
                    {tag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chapters section */}
        <div className="flex flex-col gap-3 sm:gap-4">
          <h3 className="text-xl sm:text-2xl font-bold text-black">
            Modules
          </h3>
          <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-200 overflow-hidden">
            {course.chapters.slice(0, 5).map((chapter) => (
              <div
                key={chapter.index}
                className="p-3 sm:p-4 border-b border-gray-200 flex items-start gap-3 sm:gap-4 hover:bg-gray-50 transition-colors"
              >
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-emerald-500 rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs sm:text-sm font-bold">
                    {chapter.index}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-gray-800 font-bold text-base sm:text-lg mb-1">
                    {chapter.title}
                  </h4>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                    {chapter.description}
                  </p>
                </div>
              </div>
            ))}
            {course.chapters.length > 5 && (
              <div className="p-4 text-center">
                <button className="text-black font-medium hover:text-emerald-600 transition-colors inline-flex items-center gap-1 text-sm sm:text-base">
                  Load More
                  <svg className="w-3 h-3 sm:w-4 sm:h-4 rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Trial callout */}
        <div className="p-4 sm:p-6 bg-gradient-to-r from-emerald-50 to-blue-50 rounded-xl sm:rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
          <div className="text-center sm:text-left">
            <div className="text-gray-700 font-semibold text-base sm:text-lg">
              Wondering if the course is right for you?
            </div>
            <div className="text-gray-800 text-lg sm:text-xl font-bold">
              We offer a trial lesson for free
            </div>
          </div>
          <button className="px-4 sm:px-6 py-2 rounded-lg border-2 border-emerald-500 text-emerald-500 font-bold hover:bg-emerald-500 hover:text-white transition-colors whitespace-nowrap text-sm sm:text-base">
            Book Demo Now!
          </button>
        </div>

        {/* Certificate section */}
        <div className="self-stretch flex flex-col justify-start items-start gap-3 sm:gap-4">
          <h3 className="text-xl sm:text-2xl font-bold text-black">
            Certificate
          </h3>
          <div className="self-stretch h-auto min-h-[14rem] sm:h-56 p-4 sm:p-5 bg-white rounded-xl sm:rounded-2xl border border-gray-200 flex flex-col sm:flex-row justify-start items-start gap-4 sm:gap-5">
            <div className="w-full sm:w-64 h-40 sm:h-48 p-2.5 flex justify-center">
              <Image
                src={certificate}
                alt="Certificate illustration"
                className="w-auto h-full object-contain rounded-lg"
              />
            </div>
            <div className="flex-1 flex flex-col justify-start items-start gap-3 sm:gap-5">
              <div className="self-stretch flex flex-col justify-start items-start gap-2 sm:gap-[3px]">
                <h3 className="text-xl sm:text-2xl font-bold text-black">
                  Coding Foundation
                </h3>
                <p className="self-stretch text-stone-500 text-xs sm:text-sm font-normal leading-5 sm:leading-6">
                  This Certificate of Achievement will be awarded on completion of Coding Fundamentals Module with high scores. All participants will be eligible for a Certificate of Participation.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Related topics */}
        {/* <div className="flex flex-col gap-6">
          <h3 className="text-2xl font-bold text-gray-800 text-center">
            Explore Related Topics
          </h3> */}
        {/* <div className="flex flex-wrap gap-3 justify-center">
            {["Robotics", "Electronics", "Coding", "UI/UX"].map((topic, index) => (
              <button
                key={topic}
                className={`px-5 py-2 rounded-full border border-gray-300 text-lg font-medium transition-colors ${index === 0
                  ? "bg-emerald-500 text-white border-emerald-500"
                  : "text-gray-800 hover:bg-gray-100"
                  }`}
              >
                {topic}
              </button>
            ))}
          </div> */}
        {/* </div> */}
      </div>

      {/* Right sidebar - Pricing card */}
      <div className="w-full lg:w-80 xl:w-96 flex-shrink-0 p-4 sm:p-6 bg-white rounded-xl sm:rounded-2xl border border-gray-200 shadow-sm self-start lg:sticky lg:top-4">
        <div className="w-full bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg sm:rounded-xl overflow-hidden mb-4 sm:mb-6 flex items-center justify-center shadow-lg">
          <Image
            src={course.image || defaultCourseImage}
            alt="Course illustration"
            className="w-24 sm:w-32 h-auto object-contain drop-shadow-md"
            width={128}
            height={128}
          />
        </div>

        <div className="p-2 sm:p-3 rounded-lg border border-gray-800 text-center mb-3 sm:mb-4">
          <div className="text-gray-900 font-semibold text-xs sm:text-sm">
            {classesLabel}
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:gap-3">
          <div className="flex items-end gap-2">
            <div className="text-green-600 text-xl sm:text-2xl font-extrabold">
              ₹ {Number.isNaN(price.basePrice || price.monthly) ? 0 : (price.basePrice || price.monthly).toLocaleString()}
            </div>
            {/* <div className="text-gray-500 text-xs sm:text-sm font-medium">
              per month
            </div> */}
          </div>

          <div className="space-y-1">
            {/* <div className="flex items-end gap-2">
              <div className="text-gray-800 text-sm sm:text-base font-bold">
                {price.classesPerMonth} Classes
              </div>
              <div className="text-gray-500 text-xs sm:text-sm font-medium">
                per month
              </div>
            </div>
            <div className="text-gray-500 text-xs">
              ( x INR {price.perClass} per class)
            </div> */}
          </div>

          <div className="space-y-3 sm:space-y-4 p-3 sm:p-4 bg-white rounded-lg border">
            {/* <div className="flex items-center text-gray-800 font-semibold text-sm sm:text-base">
              <Clock className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 text-blue-600" />
              {course.duration}
            </div> */}

            <div className="flex items-center text-gray-800 font-semibold text-sm sm:text-base">
              <Users className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 text-green-600" />
              {course.meetingType}
            </div>

            <div className="flex items-center text-gray-800 font-semibold text-sm sm:text-base">
              <Calendar className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 text-purple-600" />
              Age: {course.ageRange}
            </div>
          </div>

          <button
            onClick={onEnroll}
            className="w-full py-2 sm:py-3 bg-black rounded-full text-white text-sm sm:text-base font-bold hover:bg-gray-800 transition-colors mt-1 sm:mt-2"
          >
            Enroll Now
          </button>
        </div>
      </div>
    </div>
  );
}