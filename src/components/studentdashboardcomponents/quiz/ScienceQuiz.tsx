"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { X, ChevronRight } from "lucide-react";
import background from "@/assets/quizbackground.svg";
import { Quiz } from "@/lib/types";

const QUIZ_DURATION_SECONDS = 300;

function formatMMSS(totalSeconds: number) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mPart = Math.floor(s / 60)
    .toString()
    .padStart(2, "0");
  const sPart = (s % 60).toString().padStart(2, "0");
  return `${mPart}:${sPart}`;
}

interface ScienceQuizProps {
  initialQuiz: Quiz;
  onClose?: () => void;
}

export default function ScienceQuiz({
  initialQuiz,
  onClose,
}: ScienceQuizProps) {
  const [quiz] = useState<Quiz>(initialQuiz);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);

  const [remainingSeconds, setRemainingSeconds] = useState(
    QUIZ_DURATION_SECONDS
  );
  const perQuestionStartRef = useRef<number>(Date.now());
  const [questionTimes, setQuestionTimes] = useState<number[]>([]);

  useEffect(() => {
    perQuestionStartRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (showResults) return;
    const id = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) clearInterval(id);
        return Math.max(0, prev - 1);
      });
    }, 1000);
    return () => clearInterval(id);
  }, [showResults]);

  useEffect(() => {
    if (!showResults && remainingSeconds === 0) finishQuizOnTimeout();
  }, [remainingSeconds, showResults]);

  const questions = quiz?.questions ?? [];
  const questionCount = questions.length;
  const progress =
    questionCount === 0 ? 0 : ((currentQuestion + 1) / questionCount) * 100;
  const elapsedTotalSeconds = QUIZ_DURATION_SECONDS - remainingSeconds;

  const calculateScore = useMemo(() => {
    return () => {
      let correct = 0;
      answers.forEach((answer, index) => {
        if (questions[index] && answer === questions[index].correct_answer)
          correct++;
      });
      return correct;
    };
  }, [answers, questions]);

  const pushCurrentQuestionTime = () => {
    const now = Date.now();
    const deltaSec = (now - perQuestionStartRef.current) / 1000;
    setQuestionTimes((prev) => [...prev, deltaSec]);
    perQuestionStartRef.current = Date.now();
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;
    pushCurrentQuestionTime();
    setAnswers((p) => [...p, selectedAnswer]);

    if (currentQuestion < questionCount - 1) {
      setCurrentQuestion((c) => c + 1);
      setSelectedAnswer(null);
    } else {
      setShowResults(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      const prevAnswer = answers[currentQuestion - 1] ?? 0;
      setCurrentQuestion((c) => c - 1);
      setSelectedAnswer(prevAnswer === 0 ? null : prevAnswer);
      setAnswers((p) => p.slice(0, -1));
      setQuestionTimes((p) => p.slice(0, -1));
      perQuestionStartRef.current = Date.now();
    }
  };

  const handleSkip = () => {
    pushCurrentQuestionTime();
    setAnswers((p) => [...p, 0]);
    if (currentQuestion < questionCount - 1) {
      setCurrentQuestion((c) => c + 1);
      setSelectedAnswer(null);
    } else {
      setShowResults(true);
    }
  };

  const finishQuizOnTimeout = () => {
    if (showResults) return;
    const timeForCurrent = (Date.now() - perQuestionStartRef.current) / 1000;
    const completedAnswers = [...answers];
    const completedTimes = [...questionTimes];

    if (completedAnswers.length < questionCount) {
      completedAnswers.push(0);
      completedTimes.push(timeForCurrent);
    }
    while (completedAnswers.length < questionCount) {
      completedAnswers.push(0);
      completedTimes.push(0);
    }

    setAnswers(completedAnswers);
    setQuestionTimes(completedTimes);
    setShowResults(true);
  };

  const handlePlayAgain = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setAnswers([]);
    setShowResults(false);
    setRemainingSeconds(QUIZ_DURATION_SECONDS);
    setQuestionTimes([]);
    perQuestionStartRef.current = Date.now();
  };

  if (!quiz) return null;

  if (showResults) {
    const score = calculateScore();
    const percentage = questionCount
      ? Math.round((score / questionCount) * 100)
      : 0;
    const grade =
      percentage >= 90
        ? "A+"
        : percentage >= 80
        ? "A"
        : percentage >= 70
        ? "B"
        : percentage >= 60
        ? "C"
        : "D";

    return (
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full h-auto overflow-hidden px-12 py-6 relative mx-auto mt-6">
        <div className="absolute inset-0 -z-10">
          <Image
            src={background}
            alt="background"
            fill
            className="object-cover opacity-20"
            priority
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
        </div>
        <button
          onClick={onClose}
          className="fixed md:absolute top-6 right-6 md:top-4 md:right-4 text-gray-600 z-50 bg-white/80 hover:bg-white rounded-full p-1.5 shadow-md transition-all hover:scale-110"
          aria-label="Close quiz"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="text-center mb-8">
          <div className="text-[100px] mb-2">🏆</div>
          <h2 className="text-4xl font-bold text-[#D148D1] mb-2">
            {percentage}%
          </h2>
          <p className="text-2xl font-semibold text-gray-800">
            {score}/{questionCount} Correct Answers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* Score Card */}
          <div className="bg-white rounded-xl border border-gray-200 p-4 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mb-2">
              <span className="text-blue-600 text-3xl">📊</span>
            </div>
            <div>
              <p className="text-sm text-gray-500">Your Score</p>
              <p className="text-xl font-bold text-gray-800">
                {score}/{questionCount}
              </p>
            </div>
          </div>

          {/* Grade Card */}
          <div className="bg-white rounded-xl border border-gray-200 p-4 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mb-2">
              <span className="text-green-600 text-3xl">🏅</span>
            </div>
            <div>
              <p className="text-sm text-gray-500">Grade</p>
              <p className="text-xl font-bold text-gray-800">{grade}</p>
            </div>
          </div>

          {/* Time Card */}
          <div className="bg-white rounded-xl border border-gray-200 p-4 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-purple-50 flex items-center justify-center mb-2">
              <span className="text-purple-600 text-3xl">⏱️</span>
            </div>
            <div>
              <p className="text-sm text-gray-500">Time Used</p>
              <p className="text-xl font-bold text-gray-800">
                {formatMMSS(elapsedTotalSeconds)}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <Button
            onClick={handlePlayAgain}
            className="w-full sm:w-auto px-8 py-6 text-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-xl shadow-md"
          >
            Play Again
          </Button>
          <Button
            onClick={onClose}
            variant="outline"
            className="w-full sm:w-auto px-8 py-6 text-lg bg-gradient-to-r from-green-600 to-green-400  text-white font-semibold rounded-xl hover:bg-gray-50"
          >
            View Report
          </Button>
        </div>
      </div>
    );
  }

  const q = questions[currentQuestion];
  const options = [
    { id: 1, text: q.option1 },
    { id: 2, text: q.option2 },
    { id: 3, text: q.option3 },
    { id: 4, text: q.option4 },
  ];

  return (
    <div className="h-full flex items-center justify-center p-4">
      <div className="relative bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden px-6 py-4 max-w-4xl w-full max-h-[95vh] flex flex-col">
        <Image
          src={background}
          alt="background"
          fill
          className="object-cover opacity-95"
        />

        <div className="relative z-10 flex flex-col h-full">
          <button
            onClick={onClose}
            className="fixed md:absolute top-6 right-6 md:top-4 md:right-4 text-gray-600 z-50 bg-white/80 hover:bg-white rounded-full p-1.5 shadow-md transition-all hover:scale-110"
            aria-label="Close quiz"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="text-center mb-4 flex-shrink-0">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              {quiz.title}
            </h1>
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="px-2 py-1 rounded-md text-xs font-semibold bg-green-100 text-green-700">
                ⏳ {formatMMSS(remainingSeconds)}
              </span>
              <div
                className="w-full h-2 rounded-full overflow-hidden bg-gray-100"
                style={{ maxWidth: 320 }}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-green-400 to-lime-400"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">
                Question {currentQuestion + 1} of {questionCount}
              </span>
              <button onClick={handleSkip} className="text-orange-500 text-sm">
                Skip <ChevronRight className="w-3 h-3 inline" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="border-2 rounded-2xl p-4 mb-4 bg-orange-50/30 relative">
              <div className="absolute -top-2 left-4">
                <span className="px-2 py-1 bg-orange-500 text-white rounded-full text-xs font-medium">
                  Question {currentQuestion + 1}
                </span>
              </div>
              <div className="mt-2">
                <h2 className="text-lg md:text-xl font-bold text-gray-900">
                  {q.text}
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {options.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setSelectedAnswer(opt.id)}
                  className={`flex items-center gap-3 p-3 rounded-2xl border-2 transition-all ${
                    selectedAnswer === opt.id
                      ? "bg-green-500 border-green-500 text-white"
                      : "bg-gray-50 border-gray-200 text-gray-900 hover:border-gray-300"
                  }`}
                >
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold bg-[#FFEBA6] text-gray-900 flex-shrink-0">
                    {opt.id}
                  </div>
                  <span className="text-base font-medium text-left">
                    {opt.text}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between flex-shrink-0 pt-4">
            <Button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              variant="outline"
              className="px-4 py-2"
            >
              <ChevronRight className="w-4 h-4 rotate-180 mr-2" />
              Previous
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={selectedAnswer === null}
              className="px-6 py-2 bg-black text-white"
            >
              Submit
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
