"use client";

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import scienceIllustration from "@/assets/quiz1image.svg";
import quickQuizBg from "@/assets/quickquizbackground1.svg";
import scienceIllustration1 from "@/assets/quickquiz2.svg";
import mathIllustration from "@/assets/quickquiz3.svg";
import quickQuizBg2 from "@/assets/quizbg2.svg";
import quickQuizBg3 from "@/assets/quizbg3.svg";
import { AppDispatch, RootState } from "@/store/store";
import { fetchQuizzes } from "@/store/slices/quizSlice";
import ScienceQuiz from "@/components/studentdashboardcomponents/quiz/ScienceQuiz";
import { Quiz } from "@/lib/types";



interface QuickQuizzesProps {
  className?: string;
  title?: string;
  variant?: "dashboard" | "full";
}

export default function QuickQuizzes({
  className = "",
  title = "Quick Quizzes",
  variant = "dashboard",
}: QuickQuizzesProps) {
  const dispatch = useDispatch<AppDispatch>();
  const { quizzes, loading, error } = useSelector((s: RootState) => s.quiz);

  const [showScienceQuiz, setShowScienceQuiz] = useState(false);
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [currentPage, setCurrentPage] = useState(0);

  const cardsPerPage = variant === "dashboard" ? 3 : 9;
  const quizCount = quizzes?.length ?? 0;
  const totalPages = Math.max(1, Math.ceil(quizCount / cardsPerPage));

  useEffect(() => {
    setCurrentPage(0);
  }, [quizCount, cardsPerPage]);

  useEffect(() => {
    dispatch(fetchQuizzes());
  }, [dispatch]);

  const displayedQuizzes =
    quizCount > 0
      ? variant === "dashboard"
        ? quizzes.slice(currentPage * cardsPerPage, (currentPage + 1) * cardsPerPage)
        : quizzes.slice(0, 9)
      : [];

  const handlePrevious = () => setCurrentPage((p) => (p > 0 ? p - 1 : totalPages - 1));
  const handleNext = () => setCurrentPage((p) => (p < totalPages - 1 ? p + 1 : 0));

  const assetsFor = (i: number) => {
    const assets = [
      { bg: quickQuizBg, ill: scienceIllustration, color: "#E1832B" },
      { bg: quickQuizBg2, ill: scienceIllustration1, color: "#194DC3" },
      { bg: quickQuizBg3, ill: mathIllustration, color: "#0A9C9D" },
    ];
    return assets[i % assets.length];
  };

  const handleStartQuiz = (quiz: Quiz) => {
    setActiveQuiz(quiz);
    setShowScienceQuiz(true);
  };

  if (loading) {
    return (
      <Card className={`rounded-3xl bg-white p-5 shadow-2xl border-none ${className}`}>
        <h2 className="text-lg font-bold text-[#111] mb-4">{title}</h2>
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-500">Loading quizzes...</p>
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className={`rounded-3xl p-5 shadow-2xl border-none ${className}`}>
        <h2 className="text-lg font-bold text-[#111] mb-4">{title}</h2>
        <div className="flex items-center justify-center h-64">
          <p className="text-red-500">Error: {error}</p>
        </div>
      </Card>
    );
  }

  return (
    <>
      <Card className={`rounded-3xl bg-white p-5 shadow-2xl gap-4 border-none ${className}`}>
        <h2 className="text-lg font-bold text-[#111] mb-4">{title}</h2>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="rounded-full bg-[#F5F5F7] h-8 w-8" onClick={handlePrevious} aria-label="Previous quizzes">
            <ChevronLeft className="w-4 h-4" />
          </Button>

          <div className="flex-1 grid grid-cols-3 gap-3">
            {displayedQuizzes.map((q: Quiz, i: number) => {
              const assets = assetsFor(i);
              const questionCount = q?.questions?.length ?? 0;
              const estimatedDuration = Math.max(10, questionCount * 2);

              return (
                <div key={q.quiz_id} className="relative w-full h-64 rounded-xl overflow-hidden shadow-sm" aria-label={`${q.title} card`}>
                  <Image src={assets.bg} alt="bg" className="absolute inset-0 w-full h-full object-cover" priority />
                  <div className="absolute right-2 top-1">
                    <div className="bg-white/30 text-white text-xs font-semibold rounded-full px-2 py-1 backdrop-blur-sm">
                      {estimatedDuration} min
                    </div>
                  </div>

                  <div className="relative z-20 h-full p-2 flex flex-col justify-between text-white">
                    <div className="flex justify-center mt-6">
                      <div className="w-[75%] h-[100px] rounded-lg flex items-center justify-center">
                        <Image src={assets.ill} alt="ill" width={120} height={90} className="object-contain" priority />
                      </div>
                    </div>

                    <div className="rounded-xl p-1 text-left" style={{ backgroundColor: assets.color }}>
                      <div className="flex items-start justify-between p-1">
                        <div>
                          <div className="font-bold text-sm text-white line-clamp-2">{q.title}</div>
                          <div className="text-[10px] text-white">
                            {questionCount} {questionCount === 1 ? "question" : "questions"} • {q.total_marks} marks
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleStartQuiz(q)}
                        className="mt-1 w-full rounded-full bg-white text-[#333] text-[14px] font-semibold py-2 shadow-sm"
                      >
                        Start Quiz
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <Button variant="ghost" size="icon" className="rounded-full bg-[#F5F5F7] h-8 w-8" onClick={handleNext} aria-label="Next quizzes">
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </Card>

      {showScienceQuiz && activeQuiz && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-2xl h-[38rem]">
            <ScienceQuiz
              initialQuiz={activeQuiz}
              onClose={() => {
                setShowScienceQuiz(false);
                setActiveQuiz(null);
              }}
            />
          </div>
        </div>
      )}
    </>
  );
}
