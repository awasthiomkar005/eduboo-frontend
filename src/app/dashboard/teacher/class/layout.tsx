"use client";

import React from 'react';
import { usePathname } from 'next/navigation';
import ClassTabs from '@/components/teacherdashboard/class/ClassTabs';

interface ClassLayoutProps {
  children: React.ReactNode;
}

const ClassLayout: React.FC<ClassLayoutProps> = ({ children }) => {
  const pathname = usePathname();
  const isActive = (path: string) => pathname?.includes(path);

  return (
    <div className="flex flex-col gap-6">
      {/* Title and Tabs */}
      <div className="flex flex-col gap-6">
        <ClassTabs activeTab={isActive('upcoming-classes') ? 'upcoming' : 'completed'} />
      </div>

      {/* Content */}
      <div className="flex-1">
        {children}
      </div>
    </div>
  );
};

export default ClassLayout;
