import { Clock } from "lucide-react";

interface Assignment {
  id: number;
  assignedDate: string;
  dueDate: string;
  title: string;
  subtitle: string;
  tags: string[];
  submissions: {
    current: number;
    total: number;
  };
  reviewed: {
    current: number;
    total: number;
  };
  status: "pending" | "completed";
  pendingCount?: number;
}

const assignments: Assignment[] = [
  {
    id: 1,
    assignedDate: "Oct 5, 2025",
    dueDate: "Oct 12,2025",
    title: "Quadratic Equations Practice",
    subtitle: "with 5 students",
    tags: ["Mathematics", "Grade 10"],
    submissions: { current: 12, total: 15 },
    reviewed: { current: 12, total: 15 },
    status: "pending",
    pendingCount: 4,
  },
  {
    id: 2,
    assignedDate: "Oct 5, 2025",
    dueDate: "Oct 12,2025",
    title: "Quadratic Equations Practice",
    subtitle: "with 5 students",
    tags: ["Mathematics", "Grade 10"],
    submissions: { current: 12, total: 15 },
    reviewed: { current: 12, total: 15 },
    status: "completed",
  },
  {
    id: 3,
    assignedDate: "Oct 5, 2025",
    dueDate: "Oct 12,2025",
    title: "Quadratic Equations Practice",
    subtitle: "with 5 students",
    tags: ["Mathematics", "Grade 10"],
    submissions: { current: 12, total: 15 },
    reviewed: { current: 12, total: 15 },
    status: "pending",
    pendingCount: 4,
  },
];

function ProgressBar({ current, total }: { current: number; total: number }) {
  const percentage = (current / total) * 100;

  return (
    <div className="relative h-[7px] w-full">
      {/* Background track */}
      <div className="absolute left-0 top-0 h-full w-full rounded-full bg-[#1CA672]/[0.2]"></div>
      {/* Filled track */}
      <div
        className="absolute left-0 top-0 h-full rounded-full bg-[#1CA672]"
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  );
}

function AssignmentCard({ assignment }: { assignment: Assignment }) {
  return (
    <div className="flex flex-col gap-[15px] self-stretch rounded-3xl border border-[#DBDBDB] bg-white p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1">
              <span className="font-lato text-lg font-normal leading-[150%] text-text-3">
                Assigned: {assignment.assignedDate}
              </span>
            </div>
            <svg
              width="6"
              height="6"
              viewBox="0 0 6 6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="3" cy="3" r="3" fill="url(#paint0_linear)" />
              <defs>
                <linearGradient
                  id="paint0_linear"
                  x1="3"
                  y1="0"
                  x2="4.36562"
                  y2="4.62833"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#1CA672" />
                  <stop offset="1" stopColor="#0A9C9D" />
                </linearGradient>
              </defs>
            </svg>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#555555]" strokeWidth={1.5} />
              <span className="font-lato text-lg font-normal leading-[150%] text-text-3">
                Due: {assignment.dueDate}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex flex-col">
              <h2 className="font-lato text-2xl font-semibold leading-[150%] text-text-1">
                {assignment.title}
              </h2>
              <p className="font-lato text-base font-normal leading-[160%] text-text-2">
                {assignment.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-start gap-3">
              {assignment.tags.map((tag) => (
                <div
                  key={tag}
                  className="flex items-center justify-center rounded-lg bg-[rgba(210,210,210,0.4)] px-3 py-1"
                >
                  <span className="font-lato text-xs font-semibold leading-[150%] text-text-1">
                    {tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-[18px] lg:w-[221px]">
          {assignment.status === "pending" ? (
            <button className="flex items-center justify-center gap-[7px] self-stretch rounded-xl bg-status-error px-6 py-2 bg-[#DC3545]">
              <span className="font-lato text-base font-bold leading-[160%] text-white ">
                Review ({assignment.pendingCount} pending)
              </span>
            </button>
          ) : (
            <button className="flex items-center justify-center gap-[7px] self-stretch rounded-xl bg-status-success px-6 py-2 bg-[#00C239]">
              <span className="font-lato text-base font-bold leading-[160%] text-white">
                All Reviewed
              </span>
            </button>
          )}
          <button className="flex items-center justify-center gap-[7px] self-stretch rounded-xl border border-[#B2B2B2] px-6 py-2">
            <span className="font-lato text-base font-bold leading-[160%] text-text-1">
              View Details
            </span>
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-[15px] lg:flex-row">
        <div className="flex flex-1 flex-col justify-center gap-[5px] pb-[11px]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="font-lato text-base font-semibold leading-[160%] text-text-2">
                Submissions
              </span>
            </div>
            <div className="flex flex-col items-end justify-center">
              <span className="font-lato text-sm font-bold leading-[140%] text-text-3">
                {assignment.submissions.current}/{assignment.submissions.total}
              </span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-[-2.304px] self-stretch pr-2">
            <ProgressBar
              current={assignment.submissions.current}
              total={assignment.submissions.total}
            />
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-center gap-[5px] pb-[11px]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="font-lato text-base font-semibold leading-[160%] text-text-2">
                Reviewed
              </span>
            </div>
            <div className="flex flex-col items-end justify-center">
              <span className="font-lato text-sm font-bold leading-[140%] text-text-3">
                {assignment.reviewed.current}/{assignment.reviewed.total}
              </span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-[-2.304px] self-stretch pr-2">
            <ProgressBar
              current={assignment.reviewed.current}
              total={assignment.reviewed.total}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Index() {
  return (
    <div className="min-h-screen bg-white rounded-[12px] p-6 font-lato">
      <div className="mx-auto flex max-w-[1132px] flex-col gap-6">
        {assignments.map((assignment) => (
          <AssignmentCard key={assignment.id} assignment={assignment} />
        ))}
      </div>
    </div>
  );
}
