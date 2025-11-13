"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Tick from "@/assets/tick.svg";
import AllQuizResultPopup from "./AllQuizResultPopup";

interface QuizResult {
  id: number;
  subject: string;
  title: string;
  date: string;
  timeTaken: string;
  score: string;
  percentage: string;
  totalMarks: string;
}

const quizResults: QuizResult[] = [
  {
    id: 1,
    subject: "Mathematics",
    title: "Algebra Fundamentals",
    date: "10/1/2024",
    timeTaken: "25 min",
    score: "17/20",
    percentage: "85%",
    totalMarks: "85/100"
  },
  {
    id: 2,
    subject: "Physics",
    title: "Newton's Laws of Motion",
    date: "10/5/2024",
    timeTaken: "30 min",
    score: "18/20",
    percentage: "90%",
    totalMarks: "90/100"
  },
  {
    id: 3,
    subject: "Chemistry",
    title: "Periodic Table Trends",
    date: "10/10/2024",
    timeTaken: "20 min",
    score: "16/20",
    percentage: "80%",
    totalMarks: "80/100"
  }
];

const QuizResultCard = ({ result }: { result: QuizResult }) => (
  <div className="rounded-xl border border-gray-100 p-4 flex items-center justify-between">
    <div className="flex items-center gap-3">
      <Image src={Tick} alt="Completed" width={24} height={24} />
      <div>
        <div className="inline-block px-2 py-0.5 text-xs font-medium text-[#333333] border border-[#CCCCCC] rounded-[4px] mb-1">
          {result.subject}
        </div>
        <div className="text-[20px] font-semibold text-[#666666]">{result.title}</div>
        <div className="text-xs text-gray-400">
          {result.date} • {result.timeTaken} • {result.score}
        </div>
      </div>
    </div>
    <div className="text-right">
      <div className="text-[24px] font-semibold text-[#666666]">{result.percentage}</div>
      <div className="text-[18px] font-medium text-[#999999]">{result.totalMarks}</div>
    </div>
  </div>
);

const RecentQuizResults: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <section className="w-full bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <p className="text-[20px] font-semibold text-[#333333] ">Recent Quiz Results</p>
        <Link
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setOpen(true);
          }}
          className="text-xs text-gray-500"
        >
          View More →
        </Link>
      </div>
      <div className="flex flex-col gap-3">
        {quizResults.map((result) => (
          <QuizResultCard key={result.id} result={result} />
        ))}
      </div>
      {/* Popup */}
      <AllQuizResultPopup open={open} onClose={() => setOpen(false)} />
    </section>
  );
};

export default RecentQuizResults;
