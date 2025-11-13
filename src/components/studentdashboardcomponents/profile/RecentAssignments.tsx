"use client";

import React, {useState} from "react";
import Image from "next/image";
import Link from "next/link";
import Tick from "@/assets/tick.svg";
import AllAssignmentPopup from "./AllAssignmentPopup";

interface Assignment {
  id: number;
  subject: string;
  title: string;
  dueDate: string;
  submittedDate: string;
  percentage: string;
  grade: string;
}

const assignments: Assignment[] = [
  {
    id: 1,
    subject: "Mathematics",
    title: "Algebra Fundamentals",
    dueDate: "10/1/2024",
    submittedDate: "10/1/2024",
    percentage: "85%",
    grade: "A"
  },
  {
    id: 2,
    subject: "Physics",
    title: "Newton's Laws of Motion",
    dueDate: "10/5/2024",
    submittedDate: "10/4/2024",
    percentage: "92%",
    grade: "A+"
  },
  {
    id: 3,
    subject: "Chemistry",
    title: "Periodic Table Trends",
    dueDate: "10/10/2024",
    submittedDate: "10/9/2024",
    percentage: "78%",
    grade: "B+"
  }
];

const AssignmentCard = ({ assignment }: { assignment: Assignment }) => (
  <div className="rounded-xl border border-gray-100 p-4 flex items-center justify-between">
    <div className="flex items-center gap-3">
      <Image src={Tick} alt="Completed" width={24} height={24} />
      <div>
        <div className="inline-block px-2 py-0.5 text-xs font-medium text-[#333333] border border-[#CCCCCC] rounded-[4px] mb-1">
          {assignment.subject}
        </div>
        <div className="text-[20px] font-semibold text-[#666666]">{assignment.title}</div>
        <div className="text-xs text-[#999999]">Due: {assignment.dueDate} • Submitted: {assignment.submittedDate}</div>
      </div>
    </div>
    <div className="text-right">
      <div className="text-[24px] font-semibold text-[#666666]">{assignment.percentage}</div>
      <div className="text-xs text-[#999999]">Grade: {assignment.grade}</div>
    </div>
  </div>
);

const RecentAssignments: React.FC = () => {
  const [open, setOpen] = useState(false);
  return (
    <section className="w-full bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <p className="text-[20px] font-semibold text-[#333333] ">Recent Assignments</p>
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
        {assignments.map((assignment) => (
          <AssignmentCard key={assignment.id} assignment={assignment} />
        ))}
      </div>
      <AllAssignmentPopup open={open} onClose={() => setOpen(false)} />
    </section>
  );
};

export default RecentAssignments;
