

"use client";

import React from "react";
import AiHomePage from "../../aipage/AiHomePage";
import LearningHelp from "../../aipage/LearningHelp";
import ProgressRecommendation from "../../aipage/ProgressRecommendation";

function CourseDetails() {
  return (
    <div className="flex bg-[#F4FAFC]">
      {/* <Sidebar /> */}
      <div className="bg-[#F4FAFC]">
        {/* <Header className="mr-4 mt-2" /> */}
        <div className="flex flex-col gap-4 mr-4 mt-4 ">
          <AiHomePage />
          <LearningHelp />
          <ProgressRecommendation />
        </div>
      </div>
    </div>
  );
}

export default CourseDetails;
