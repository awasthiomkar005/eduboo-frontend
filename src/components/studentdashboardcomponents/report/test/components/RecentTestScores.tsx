"use client";

import React from "react";
import Image from "next/image";
import emptyTick from "@/assets/emptyTick.svg";

type Item = {
  title: string;
  subtitle: string;
  score: string;
  color: string; // left dot color
};

const items: Item[] = [
  {
    title: "Quadratic Equations Quiz",
    subtitle: "2 days ago",
    score: "92%",
    color: "#10B981", // emerald
  },
  {
    title: "Linear Functions Test",
    subtitle: "1 week ago",
    score: "88%",
    color: "#3B82F6", // blue
  },
  {
    title: "Polynomials Assessment",
    subtitle: "2 weeks ago",
    score: "80%",
    color: "#8B5CF6", // violet
  },
];

const RecentTestScores: React.FC = () => {
  // Function to get colors based on score
  const getScoreStyles = (score: string) => {
    const scoreValue = parseInt(score);
    
    if (scoreValue >= 91) {
      return {
        circleBg: '#1CA672',
        scoreBg: 'rgba(28, 166, 114, 0.1)',
        scoreBorder: 'rgba(28, 166, 114, 0.5)',
        scoreText: '#1CA672'
      };
    } else if (scoreValue >= 81) {
      return {
        circleBg: '#0083CA',
        scoreBg: 'rgba(0, 131, 202, 0.1)',
        scoreBorder: 'rgba(0, 131, 202, 0.5)',
        scoreText: '#0083CA'
      };
    } else {
      return {
        circleBg: '#5A42DC',
        scoreBg: 'rgba(90, 66, 220, 0.1)',
        scoreBorder: 'rgba(90, 66, 220, 0.5)',
        scoreText: '#5A42DC'
      };
    }
  };

  return (
    <section className="w-full bg-white rounded-[21px] p-6 md:p-8">
      <p className="text-2xl font-semibold text-slate-800">Recent Test Scores</p>

      <div className="mt-4 space-y-3">
        {items.map((it, idx) => {
          const styles = getScoreStyles(it.score);
          
          return (
            <div
              key={idx}
              className="flex items-center justify-between rounded-xl bg-white border border-slate-100 px-5 py-4 shadow-[0_1px_0_rgba(0,0,0,0.03)]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div 
                  className="flex h-5 w-5 items-center justify-center rounded-full"
                  style={{ backgroundColor: styles.circleBg }}
                >
                  <Image 
                    src={emptyTick} 
                    alt="" 
                    width={9} 
                    height={9}
                    className="text-white"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-slate-800 font-medium truncate">{it.title}</div>
                  <div className="text-slate-500 text-sm">{it.subtitle}</div>
                </div>
              </div>

              <div className="shrink-0">
                <span 
                  className="inline-flex items-center rounded-[12px] px-[12px] py-[6px] text-[18px] font-semibold"
                  style={{ 
                    backgroundColor: styles.scoreBg,
                    color: styles.scoreText,
                    border: `1px solid ${styles.scoreBorder}`
                  }}
                >
                  {it.score}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default RecentTestScores;
