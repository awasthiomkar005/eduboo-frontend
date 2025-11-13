"use client";

import React from "react";
import ChallengeCard from "./ChallengeCard";

import mathQuestSrc from "@/assets/math-quest.svg";
import scienceLabSrc from "@/assets/gamecard-2.svg";

const challenges = [
  {
    id: 1,
    title: "Math Puzzle Quest",
    focus: "Focus: Algebra & Problem Solving",
    category: "Math",
    difficulty: "Intermediate",
    difficultyColor: "#B16800",
    difficultyBg: "rgba(254, 153, 9, 0.24)",
    emoji: "🧮",
    xp: 250,
    rating: 4.8,
    studentsCompleted: 12543,
    heroBg: "#278ADE",
    heroImage: mathQuestSrc,
  },
  {
    id: 2,
    title: "Word Wizard",
    focus: "Focus: Chemistry Basics",
    category: "Science",
    difficulty: "Beginner",
    difficultyColor: "#007ED4",
    difficultyBg: "rgba(0, 126, 212, 0.17)",
    emoji: "🔬",
    xp: 180,
    rating: 4.6,
    studentsCompleted: 8542,
    heroBg: "#EF7356",
    heroImage: scienceLabSrc,
  }
];

export default function Index() {
  return (
    <div className="min-h-screen bg-[#F4FAFC] py-8 px-4 sm:px-6 lg:px-1">
      <div className="">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {challenges.map((challenge) => (
            <ChallengeCard key={challenge.id} {...challenge} />
          ))}
        </div>
      </div>
    </div>
  );
}
