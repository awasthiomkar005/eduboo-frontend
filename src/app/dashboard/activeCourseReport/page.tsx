
"use client";

import React from "react";


import ActiveCourses from "@/components/studentdashboardcomponents/activecourse/ActiveCourses";
import RightSidebar from "@/components/studentdashboardcomponents/RightSidebar";



export default function StudentDashboard() {


  return (
    <main className=" p-4 flex flex-col gap-6">
      <div className="flex gap-6 mt-4">
        {/* Left Content (Main columns) */}
        <div className="flex-[2] flex flex-col gap-6">

          <ActiveCourses />
     
      

        </div>
        <RightSidebar />
      </div>
    </main>
  );
}
