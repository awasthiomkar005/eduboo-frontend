"use client";

import React from 'react';
import { usePathname } from 'next/navigation';
import MonthlySummaryReport from '@/components/studentdashboardcomponents/report/ai-analytics/components/MonthlySummaryReport';
import Link from 'next/link';

interface HomeworkLayoutProps {
  children: React.ReactNode;
}

const HomeworkLayout: React.FC<HomeworkLayoutProps> = ({ children }) => {
  const pathname = usePathname();
  const basePath = '/dashboard/teacher/homework';

  const tabs = [
    {
      id: 'active',
      label: 'Active Assignments',
      href: `${basePath}/active-assignments`,
    },
    {
      id: 'needs-review',
      label: 'Needs Review',
      href: `${basePath}/needs-review`,
    },
    {
      id: 'completed',
      label: 'Completed',
      href: `${basePath}/completed`,
    },
    {
      id: 'analytics',
      label: 'Analytics',
      href: `${basePath}/analytics`,
    },
  ];

  return (
    <div className="flex flex-col gap-6 p-1">
      {/* Monthly Summary Report */}
      <MonthlySummaryReport />

      {/* Tabs */}
      <div className="w-full">
        <div 
          className="
            inline-flex w-full 
            items-center justify-between
            rounded-[24px] 
            bg-white 
          "
          role="tablist"
          aria-label="Homework sections"
        >
          {tabs.map((tab) => {
            const isActive = pathname === tab.href || 
                           (tab.id === 'active' && pathname === basePath);
            
            return (
              <Link
                key={tab.id}
                href={tab.href}
                className={`
                  flex-1 py-3 px-2 text-center text-sm font-medium transition-all duration-200
                  ${isActive 
                    ? 'text-white bg-[#1CA672] rounded-[24px] ' 
                    : 'text-[#555555] hover:text-[#1CA672]'
                  }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1">
        {children}
      </div>
    </div>
  );
};

export default HomeworkLayout;
