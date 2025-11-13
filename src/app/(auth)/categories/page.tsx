"use client";

import { useState } from "react";
import Category from "@/components/Category";
import Footer from "@/components/common/Footer";
import CourseDescription from "@/components/CourseDescription";


export default function CategoriesPage() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);

  return (
    <div className="">
      {/* <HeroWithNavbar /> */}
      <CourseDescription 
        showDemoBadge={true} 
        onCategorySelect={setSelectedCategoryId}
      />
      <Category selectedCategoryId={selectedCategoryId} />
      <Footer />
    </div>
  );
}
