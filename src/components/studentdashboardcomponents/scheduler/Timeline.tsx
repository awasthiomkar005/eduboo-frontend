"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";

type Event = {
  time: string;
  title: string;
  subtitle: string;
  color: string;
  gradientClass?: string;
  imageSrc: StaticImageData | string;
  imageAlt?: string;
};

import tabsmenu2 from "../../../assets/tabsmenu2.svg";
import timelineimage1 from "../../../assets/timelineimage1.svg";
import timelineimage2 from "../../../assets/timelineimage2.svg";
import timelineimage3 from "../../../assets/timelineimage3.svg";

const events: Event[] = [
  {
    time: "10 am",
    title: "Python Programming",
    subtitle: "Group Class",
    color: "#f472b6",
    gradientClass: "bg-gradient-to-l from-pink-500 to-pink-400",
    imageSrc: tabsmenu2,
    imageAlt: "python class",
  },
  {
    time: "12 pm",
    title: "Assignment pending",
    subtitle: "12:00 - 01:00",
    color: "#60a5fa",
    gradientClass: "bg-gradient-to-l from-blue-500 to-blue-400",
    imageSrc: timelineimage1,
    imageAlt: "assignment",
  },
  {
    time: "1 pm",
    title: "Quiz task to do",
    subtitle: "Duration: 15 min",
    color: "#fb923c",
    gradientClass: "bg-gradient-to-l from-orange-500 to-orange-400",
    imageSrc: timelineimage2,
    imageAlt: "quiz",
  },
  {
    time: "4 pm",
    title: "Quiz task to do",
    subtitle: "Duration: 15 min",
    color: "#fb923c",
    gradientClass: "bg-gradient-to-l from-orange-500 to-orange-400",
    imageSrc: timelineimage3,
    imageAlt: "quiz-2",
  },
];

function hexToRgba(hex: string, alpha = 1) {
  const h = hex.replace("#", "");
  const bigint = parseInt(h, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

const ScheduleTimeline: React.FC = () => (
  <div className="bg-white rounded-xl w-full p-3">
    <div
      className="relative flex flex-col gap-4 max-h-[240px] overflow-y-scroll"
      style={{
        scrollbarWidth: "none",
        msOverflowStyle: "none",
        WebkitOverflowScrolling: "touch",
      }}
    >
      <style>{`
        .bg-white > div::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      {events.map((event, idx) => (
        <div key={idx} className="flex items-center">
          {/* Time label with horizontal connecting line */}
          <div className="relative w-[95px]">
            <div className="text-gray-500 font-medium text-[12px] text-center mb-4">
              {event.time}
            </div>
            <div className="absolute start-0 left-0 right-0 -bottom-2 h-px bg-gray-300"></div>
          </div>

          {/* Event Card - prefer Tailwind gradient class, fallback to inline gradient */}
          <div
            className={`flex items-center px-2 py-3 mt-2 rounded-xl text-white w-full  ${
              event.gradientClass || ""
            }`}
            style={{
              ...(event.gradientClass
                ? {}
                : {
                    background: `linear-gradient(90deg, ${
                      event.color
                    }, ${hexToRgba(event.color, 0.85)})`,
                  }),
            }}
          >
            <div className="w-8 h-8 mr-3 flex items-center justify-center rounded-md">
              <Image
                src={event.imageSrc}
                alt={event.imageAlt || "event image"}
                width={25}
                height={25}
              />
            </div>

            <div>
              <div className="font-normal text-[12px]">{event.title}</div>
              <div className="text-xs opacity-80">{event.subtitle}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default ScheduleTimeline;
