"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp } from "lucide-react";
import Image, { StaticImageData } from "next/image";
import CourseDetails1 from "@/assets/coursedetails1.svg";
import CourseDetails2 from "@/assets/coursedetails2.svg";
import CourseDetails3 from "@/assets/coursedetails33.svg";
import CardFeature1 from "@/assets/Cardfeature1.svg";
import IntermediateIcon from "@/assets/Intermediate.svg";
import AdvancedIcon from "@/assets/Advance.svg";
import ExpertIcon from "@/assets/Expert.svg";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchCoursesByCountry } from "@/store/slices/coursesSlice";

type CourseWithPricing = {
  course_id: string;
  course_name: string;
  course_image?: string;
  number_of_modules?: number;
  pricing?: {
    base_price?: number;
    current_price?: number;
    discounted_price?: number;
    discount?: number;
    discount_percentage?: number;
  };
  // keep other backend fields you read
};

type ExpandedSections = {
  courses: boolean;
  details: boolean;
  duration: boolean;
};

const courseTypesOptions = [
  {
    id: "oneonone",
    title: "1 on 1 Classes",
    icon: CourseDetails1,
  },
  {
    id: "group",
    title: "Group Class",
    icon: CourseDetails2,
  },
  {
    id: "recorded",
    title: "Recorded Tutorial",
    icon: CourseDetails3,
  },
];

const Payment: React.FC = () => {
  const router = useRouter();
  const [selectedCourse, setSelectedCourse] = useState<string>("");
  const [expandedSections, setExpandedSections] = useState<ExpandedSections>({
    courses: true,
    details: false,
    duration: false,
  });

  const { courses: reduxCourses } = useAppSelector(
    (state) => state.courses as { courses: CourseWithPricing[] }
  );

  const [country, setCountry] = useState<string>("");
  const dispatch = useAppDispatch();
  const [selectedCourseType, setSelectedCourseType] = useState<string>("");
  const [courseLevel, setCourseLevel] = useState<number>(0);
  const [totalClasses, setTotalClasses] = useState<number>(0);
  const [completedSections, setCompletedSections] = useState({
    courses: false,
    details: false,
    duration: false,
  });

  // derived selected course and price helpers
  const sel = reduxCourses?.find(
    (c: CourseWithPricing) => c.course_id === selectedCourse
  );
  const maxClasses = sel?.number_of_modules ?? 20;
  
  // Calculate price based on selected modules
  const basePricePerModule = (sel?.pricing?.base_price ?? 0) / maxClasses;
  const basePrice = totalClasses > 0 ? basePricePerModule * totalClasses : (sel?.pricing?.base_price ?? 0);
  const discountPercentage = sel?.pricing?.discount_percentage ?? 0;
  const discountedPrice = basePrice - (basePrice * discountPercentage / 100);
  const discountAmount = basePrice - discountedPrice;

  useEffect(() => {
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
  }, []);

  useEffect(() => {
    console.log("country name :", country);
    dispatch(fetchCoursesByCountry(country));
  }, [dispatch, country]);

  useEffect(() => {
    console.log("courses coming is :", reduxCourses);
  });

  // Snap to nearest course level (0, 33.33, 66.66, 100)
  const snapToNearestLevel = (value: number) => {
    const levels = [0, 33.33, 66.66, 100];
    return levels.reduce((prev, curr) =>
      Math.abs(curr - value) < Math.abs(prev - value) ? curr : prev
    );
  };

  // Reusable Next button utilities so style changes apply everywhere consistently
  const getNextButtonClass = (disabled: boolean) =>
    `px-10 ${
      disabled
        ? "bg-[#FFFFFF10] text-black border rounded-xl  border-black cursor-not-allowed"
        : "bg-[#000000] border border-0 rounded-xl text-white hover:bg-gray-800"
    }`;

  type NextButtonProps = {
    onClick: () => void;
    disabled?: boolean;
  };

  const NextButton: React.FC<NextButtonProps> = ({
    onClick,
    disabled = false,
  }) => (
    <Button
      className={getNextButtonClass(Boolean(disabled))}
      onClick={onClick}
      disabled={disabled}
    >
      Next
    </Button>
  );

  const toggleSection = (section: keyof ExpandedSections) => {
    // If closing the duration section and a duration is selected, mark it as completed
    if (
      section === "duration" &&
      expandedSections[section] &&
      totalClasses > 0
    ) {
      setCompletedSections((prev) => ({ ...prev, duration: true }));
    }

    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleNextStep = (section: "courses" | "details" | "duration") => {
    if (section === "courses") {
      // Check if a course is selected before proceeding
      if (!selectedCourse) {
        return; // Don't proceed if no course is selected
      }
      setCompletedSections((p) => ({ ...p, courses: true }));
      setExpandedSections({ courses: false, details: true, duration: false });
    } else if (section === "details") {
      setCompletedSections((p) => ({ ...p, details: true }));

      // If Recorded Tutorial is selected, skip the duration selection
      if (selectedCourseType === "recorded") {
        setCompletedSections((p) => ({ ...p, duration: true }));
        setExpandedSections({
          courses: false,
          details: false,
          duration: false,
        });
        // Set totalClasses to maximum modules when Recorded Tutorial is selected
        const selectedCourseData = reduxCourses?.find(
          (c: CourseWithPricing) => c.course_id === selectedCourse
        );
        setTotalClasses(selectedCourseData?.number_of_modules ?? 20);
      } else {
        setExpandedSections({ courses: false, details: false, duration: true });
      }
    } else if (section === "duration") {
      setCompletedSections((p) => ({ ...p, duration: true }));
      setExpandedSections({ courses: false, details: false, duration: false });
    }

    console.log("selected couses :", reduxCourses);
  };

  type SectionKey = keyof ExpandedSections;
  const accordionList: {
    id: SectionKey;
    title: string;
    icon: StaticImageData | string;
  }[] = [
    { id: "courses", title: "What Courses We Offer", icon: "📚" },
    { id: "details", title: "Course Details", icon: "📖" },
    { id: "duration", title: "Course Duration", icon: "⏱️" },
  ];

  const handleKnowMoreClick = () => {
    if (selectedCourse) {
      router.push(`/course-details/${selectedCourse}`);
    }
  };

  const renderSectionContent = (id: SectionKey) => {
    if (id === "courses") {
      return (
        <>
          <div className="px-4">
            <div
              className="overflow-y-auto py-6 pr-2"
              style={{
                maxHeight: "270px",
              }}
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-4">
                {reduxCourses.map((course) => (
                  <div
                    key={course.course_id}
                    className={`pt-8 pb-4 px-4 rounded-xl border-2 cursor-pointer transition-all hover:shadow-md flex flex-col items-center ${
                      selectedCourse === course.course_id
                        ? "border-emerald-500 bg-emerald-50"
                        : "border-gray-200 bg-white hover:border-emerald-300"
                    }`}
                    onClick={() =>
                      setSelectedCourse((prev) =>
                        prev === course.course_id ? "" : course.course_id
                      )
                    }
                  >
                    <div className="relative -mt-14 mb-2 w-14 h-14 rounded-xl flex items-center justify-center">
                      {course.course_image ? (
                        <Image
                          src={course.course_image}
                          alt={course.course_name}
                          width={80}
                          height={80}
                          style={{ objectFit: "contain" }}
                        />
                      ) : (
                        <div className="w-20 h-20 bg-gray-100 rounded" />
                      )}
                    </div>

                    <div className="text-sm font-medium  text-gray-700 text-center leading-tight">
                      {course.course_name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-end mt-2">
              <NextButton
                onClick={() => handleNextStep("courses")}
                disabled={!selectedCourse}
              />
            </div>
          </div>
        </>
      );
    }

    if (id === "details") {
      return (
        <>
          <div className="mt-6 space-y-6">
            <h4 className="text-md text-gray-700 mb-3 font-medium">
              Course Type
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {courseTypesOptions.map((opt) => {
                const isActive = selectedCourseType === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() =>
                      setSelectedCourseType((prev) =>
                        prev === opt.id ? "" : opt.id
                      )
                    }
                    className={`flex items-center gap-6 p-4 rounded-2xl  shadow-sm transition-all
                      text-left w-full hover:shadow-lg focus:outline-none ${
                        selectedCourseType === opt.id
                          ? "border-emerald-500 bg-[#EDFFF8]"
                          : "border-gray-200 bg-white hover:border-emerald-300"
                      }`}
                    aria-pressed={isActive}
                  >
                    <div className="w-20 h-20 flex items-center justify-center rounded-xl bg-white shadow-inner">
                      <Image
                        src={opt.icon}
                        alt={opt.title}
                        width={68}
                        height={68}
                        style={{ objectFit: "contain" }}
                      />
                    </div>

                    <div className="flex-1">
                      <div className="text-1xl font-semibold text-gray-800">
                        {opt.title}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-4">
              <h4 className="text-md text-gray-700 mb-3 font-medium">
                Course Level
              </h4>

              <div className="flex items-center justify-between mb-4 px-0">
                <div
                  className="flex flex-col items-center cursor-pointer"
                  onClick={() => setCourseLevel(0)}
                >
                  <Image
                    src={IntermediateIcon}
                    alt="Beginner"
                    width={30}
                    height={30}
                    style={{ objectFit: "contain" }}
                  />
                  <div className="mt-2 text-sm text-gray-600">Beginner</div>
                </div>

                <div
                  className="flex flex-col items-center cursor-pointer"
                  onClick={() => setCourseLevel(33.33)}
                >
                  <Image
                    src={CardFeature1}
                    alt="Intermediate"
                    width={27}
                    height={27}
                    style={{ objectFit: "contain" }}
                  />
                  <div className="mt-2 text-sm text-gray-600">Intermediate</div>
                </div>

                <div
                  className="flex flex-col items-center cursor-pointer"
                  onClick={() => setCourseLevel(66.66)}
                >
                  <Image
                    src={AdvancedIcon}
                    alt="Advanced"
                    width={26}
                    height={26}
                    style={{ objectFit: "contain" }}
                  />
                  <div className="mt-2 text-sm text-gray-600">Advanced</div>
                </div>
                <div
                  className="flex flex-col items-center cursor-pointer"
                  onClick={() => setCourseLevel(100)}
                >
                  <Image
                    src={ExpertIcon}
                    alt="Expert"
                    width={43}
                    height={43}
                    style={{ objectFit: "contain" }}
                  />
                  <div className="mt-2 text-sm text-gray-600">Expert</div>
                </div>
              </div>

              <div className="relative h-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="h-2 w-full rounded-full bg-gray-200 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${courseLevel}%`,
                        background:
                          "linear-gradient(to right, #06b6d4, #8be33a)",
                        transition: "width 160ms ease",
                      }}
                    />
                  </div>
                </div>

                <div
                  className="absolute top-[-1px] transform -translate-x-1/2"
                  style={{ left: `${courseLevel}%` }}
                  aria-hidden
                >
                  <div className="w-6 h-6 rounded-full bg-white shadow-md border border-gray-200" />
                </div>

                <input
                  type="range"
                  min={0}
                  max={100}
                  value={courseLevel}
                  onChange={(e) => {
                    const value = Number(e.target.value);
                    setCourseLevel(snapToNearestLevel(value));
                  }}
                  className="absolute inset-0 w-full h-6 appearance-none bg-transparent pointer-events-auto"
                  aria-label="Course level"
                  style={{ opacity: 0 }}
                />
              </div>
            </div>

            <div className="flex justify-end">
              <NextButton
                onClick={() => handleNextStep("details")}
                disabled={!selectedCourseType}
              />
            </div>
          </div>
        </>
      );
    }
    return (
      <>
        <div className="mt-6">
          <h4 className="text-md text-gray-700 mb-4 font-medium">
            Select Duration
          </h4>

          <div className="grid grid-cols-4 gap-4">
            {[
              { id: "quarter", label: "Quarter", fraction: 0.25 },
              { id: "half", label: "Half", fraction: 0.5 },
              { id: "three-quarter", label: "Three-Quarter", fraction: 0.75 },
              { id: "full", label: "Full", fraction: 1 },
            ].map((option) => {
              const isSelected =
                Math.abs(totalClasses / maxClasses - option.fraction) < 0.01;
              const modulesForOption = Math.round(maxClasses * option.fraction);
              return (
                <div
                  key={option.id}
                  onClick={() => setTotalClasses(modulesForOption)}
                  className={`relative p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    isSelected
                      ? "border-transparent bg-gradient-to-r from-[#1CA672] to-[#0A9C9D] text-white"
                      : "border-gray-200 bg-white hover:border-[#1CA672]"
                  }`}
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          isSelected ? "border-white" : "border-gray-300"
                        }`}
                      >
                        {isSelected && (
                          <div className="w-3 h-3 rounded-full bg-white"></div>
                        )}
                      </div>
                      <span
                        className={`text-sm font-medium ${
                          isSelected ? "text-white" : "text-gray-700"
                        }`}
                      >
                        {option.label}
                      </span>
                    </div>
                    {/* <div className="text-center">
                      <span
                        className={`text-xs ${
                          isSelected ? "text-white/80" : "text-gray-500"
                        }`}
                      >
                        {modulesForOption}{" "}
                        {modulesForOption === 1 ? "Module" : "Modules"}
                      </span>
                    </div> */}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Total Modules</span>
              <span className="text-lg font-semibold text-gray-800">
                {totalClasses} {totalClasses === 1 ? "Module" : "Modules"}
              </span>
            </div>
          </div>
        </div>
      </>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1CA672] to-[#0A9C9D] p-4 md:p-8 relative overflow-hidden">
      {/* Floating numbers background layer (kept non-interactive and scoped) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 select-none"
      >
        <span
          className="bg-num"
          style={{
            left: "6%",
            top: "10%",
            fontSize: "50px",
            animationDuration: "6s",
          }}
        >
          8
        </span>
        <span
          className="bg-num"
          style={{
            left: "2%",
            top: "38%",
            fontSize: "55px",
            animationDuration: "9s",
          }}
        >
          5
        </span>
        <span
          className="bg-num"
          style={{
            left: "18%",
            top: "16%",
            fontSize: "55px",
            animationDuration: "7s",
          }}
        >
          7
        </span>
        <span
          className="bg-num"
          style={{
            left: "28%",
            top: "28%",
            fontSize: "55px",
            animationDuration: "5.5s",
          }}
        >
          1
        </span>
        <span
          className="bg-num"
          style={{
            left: "44%",
            top: "12%",
            fontSize: "55px",
            animationDuration: "6.8s",
          }}
        >
          9
        </span>
        <span
          className="bg-num"
          style={{
            left: "58%",
            top: "20%",
            fontSize: "55px",
            animationDuration: "6.2s",
          }}
        >
          3
        </span>
        <span
          className="bg-num"
          style={{
            left: "74%",
            top: "14%",
            fontSize: "55px",
            animationDuration: "5.8s",
          }}
        >
          2
        </span>
        <span
          className="bg-num"
          style={{
            left: "90%",
            top: "42%",
            fontSize: "55px",
            animationDuration: "8s",
          }}
        >
          6
        </span>
        <span
          className="bg-num"
          style={{
            left: "66%",
            top: "46%",
            fontSize: "55px",
            animationDuration: "7.6s",
          }}
        >
          0
        </span>
        <span
          className="bg-num"
          style={{
            left: "36%",
            top: "54%",
            fontSize: "55px",
            animationDuration: "6.4s",
          }}
        >
          4
        </span>
        <span
          className="bg-num"
          style={{
            left: "14%",
            top: "62%",
            fontSize: "55px",
            animationDuration: "5.9s",
          }}
        >
          8
        </span>
        <span
          className="bg-num"
          style={{
            left: "52%",
            top: "70%",
            fontSize: "55px",
            animationDuration: "7.2s",
          }}
        >
          7
        </span>
        <span
          className="bg-num"
          style={{
            left: "78%",
            top: "50%",
            fontSize: "55px",
            animationDuration: "8.6s",
          }}
        >
          9
        </span>
        <span
          className="bg-num"
          style={{
            left: "8%",
            top: "82%",
            fontSize: "55px",
            animationDuration: "5.4s",
          }}
        >
          1
        </span>
      </div>
      <style jsx>{`
        .bg-num {
          position: absolute;
          color: rgba(255, 255, 255, 0.35);
          font-weight: 700;
          animation-name: float;
          animation-duration: 7s;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
        }
        @keyframes float {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0.9;
          }
          50% {
            transform: translateY(-14px) translateX(2px);
            opacity: 1;
          }
          100% {
            transform: translateY(0) translateX(0);
            opacity: 0.9;
          }
        }
      `}</style>
      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">
            What Makes YuvaX Better
          </p>
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <ul className="space-y-4">
              {accordionList.map((accordion) => {
                const isExpanded = expandedSections[accordion.id];
                const isCompleted = completedSections[accordion.id];
                const isDurationDisabled =
                  selectedCourseType === "recorded" &&
                  accordion.id === "duration";

                return (
                  <li key={accordion.id}>
                    <Card
                      className={`bg-white/60 backdrop-blur-[50.7px] rounded-3xl border-0 ${
                        isDurationDisabled ? "opacity-60" : ""
                      }`}
                    >
                      <CardContent className={isExpanded ? "px-6" : "px-6"}>
                        <div
                          className={`flex items-center justify-between ${
                            isDurationDisabled
                              ? "cursor-not-allowed"
                              : "cursor-pointer"
                          }`}
                          onClick={() => {
                            if (!isDurationDisabled) {
                              toggleSection(accordion.id);
                            }
                          }}
                        >
                          <div className="flex items-center gap-2">
                            {typeof accordion.icon === "string" ? (
                              <span className="text-orange-500">
                                {accordion.icon}
                              </span>
                            ) : (
                              <Image
                                src={accordion.icon as StaticImageData}
                                alt={`${accordion.title} Icon`}
                                width={24}
                                height={24}
                                className="object-contain"
                              />
                            )}
                            <h3 className="text-lg font-semibold text-gray-800">
                              {accordion.title}
                            </h3>
                          </div>

                          <div className="flex items-center gap-3">
                            {isCompleted && !isExpanded && (
                              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-emerald-600 text-white text-xs font-semibold">
                                ✓
                              </span>
                            )}
                            {isExpanded ? (
                              <ChevronUp className="w-5 h-5 text-gray-600" />
                            ) : (
                              <ChevronDown className="w-5 h-5 text-gray-600" />
                            )}
                          </div>
                        </div>
                        {isExpanded && (
                          <div
                            className={accordion.id === "courses" ? "mt-6" : ""}
                          >
                            {renderSectionContent(accordion.id)}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="lg:col-span-1">
            <Card className="bg-white/60 backdrop-blur-sm sticky top-4  rounded-3xl border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-center mb-6">
                  <p className="text-2xl font-bold text-[#111111] text-center">
                    Your Custom Plan
                  </p>
                </div>

                <div className="bg-[#FFFFFF] rounded-2xl p-4 lg:py-2 mb-4 space-y-4">
                  <div className="flex justify-between items-center py-2 mb-2 border-b-[1.32px] [border-image:linear-gradient(to_right,#E2E2E2,#E2E2E2_0%)_1]">
                    <span className="text-[#999999] font-medium">Course</span>
                    <span className="text-[#666666] font-bold">
                      {selectedCourse ? sel?.course_name || "Coding" : "-"}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-2 mb-2 border-b-[1.32px] [border-image:linear-gradient(to_right,#E2E2E2,#E2E2E2_0%)_1]">
                    <span className="text-[#999999] font-medium">
                      Course Type
                    </span>
                    <span className="text-[#666666] font-bold">
                      {selectedCourseType
                        ? courseTypesOptions.find(
                            (type) => type.id === selectedCourseType
                          )?.title || "-"
                        : "-"}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-2 mb-2 border-b-[1.32px] [border-image:linear-gradient(to_right,#E2E2E2,#E2E2E2_0%)_1]">
                    <span className="text-[#999999] font-medium">
                      Course Duration
                    </span>
                    <span className="text-[#666666] font-bold">
                      {totalClasses > 0
                        ? `${totalClasses} ${
                            totalClasses === 1 ? "Module" : "Modules"
                          }`
                        : "-"}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-2 mb-2 border-b-[1.32px] [border-image:linear-gradient(to_right,#E2E2E2,#E2E2E2_0%)_1]">
                    <span className="text-[#00C239] font-medium">You Save</span>
                    <span className="text-[#00C239] font-bold">
                      ₹
                      {selectedCourse
                        ? discountAmount.toLocaleString("en-IN")
                        : "0"}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-2 mb-3">
                    <span className="text-[#999999]">Total Amount</span>
                    <div className="text-right">
                      {selectedCourse && discountPercentage > 0 && (
                        <div className="text-sm text-gray-400 line-through">
                          ₹{basePrice.toLocaleString("en-IN")}
                        </div>
                      )}
                      <span className="text-[#666666] font-semibold">
                        ₹
                        {selectedCourse
                          ? discountedPrice.toLocaleString("en-IN")
                          : "0"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#FFFFFF] rounded-2xl p-4 mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[#666666]">Monthly Price</span>
                    <div className="text-right">
                      {selectedCourse && discountPercentage > 0 && (
                        <div className="text-sm text-gray-400 line-through">
                          ₹{basePrice.toLocaleString("en-IN")}
                        </div>
                      )}
                      <div className="text-xl font-bold text-[#333333]">
                        ₹{selectedCourse
                          ? discountedPrice.toLocaleString("en-IN")
                          : "0"}
                      </div>
                      <div className="text-sm text-[#666666]">/month</div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-[#666666]">Total:</span>
                    <span className="text-[#00C239] font-semibold">
                      {selectedCourse
                        ? `₹${discountedPrice.toLocaleString(
                            "en-IN"
                          )} (Save ₹${discountAmount.toLocaleString("en-IN")})`
                        : "₹0 (Save ₹0)"}
                    </span>
                  </div>
                </div>
                          
                <Button
                  onClick={handleKnowMoreClick}
                  className={`w-full rounded-xl text-white ${
                    selectedCourse &&
                    selectedCourseType &&
                    (selectedCourseType === "recorded" || totalClasses > 0)
                      ? "bg-[#1CA672] hover:bg-[#1CA672] cursor-pointer"
                      : "bg-[#999999] hover:bg-[#999999] cursor-not-allowed"
                  }`}
                  disabled={
                    !selectedCourse ||
                    !selectedCourseType ||
                    (selectedCourseType !== "recorded" && totalClasses === 0)
                  }
                >
                  Know more about the plan
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
