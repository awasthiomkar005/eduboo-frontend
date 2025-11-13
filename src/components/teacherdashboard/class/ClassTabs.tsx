"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface ClassTabsProps {
  activeTab?: 'upcoming' | 'completed';
}

const ClassTabs: React.FC<ClassTabsProps> = () => {
  const pathname = usePathname();
  const basePath = '/dashboard/teacher/class';

  const tabs = [
    {
      id: 'upcoming',
      label: 'Upcoming Classes',
      href: `${basePath}/upcoming-classes`,
    },
    {
      id: 'completed',
      label: 'Completed Classes',
      href: `${basePath}/completed-classes`,
    },
  ];

  return (
    <div className="w-full flex justify-center mb-3">
      <div 
        className="
          inline-flex w-full 
          items-center justify-between
          rounded-[24px] border border-[#E5E5E5]
          bg-white 
        "
        role="tablist"
        aria-label="Class sections"
      >
        {tabs.map((tab) => {
          const isActive = pathname === tab.href || 
                         (tab.id === 'upcoming' && pathname === basePath);
          
          return (
            <Link
              key={tab.id}
              href={tab.href}
              className={`
                flex-1 py-3 px-2 text-center text-sm font-medium transition-all duration-200
                ${isActive 
                  ? 'bg-[#1CA672] text-white rounded-[20px] shadow-sm' 
                  : 'text-[#6C757D] hover:text-[#1890FF]'
                }
              `}
              role="tab"
              aria-selected={isActive}
              aria-controls={`${tab.id}-tab`}
              id={tab.id}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default ClassTabs;
