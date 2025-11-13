"use client";

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setUserRole } from '@/store/slices/dashboardSlice';



interface TeacherLayoutProps {
  children: React.ReactNode;
}

const TeacherLayout: React.FC<TeacherLayoutProps> = ({ children }) => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const user = useAppSelector((state) => state.auth.user);

  // Set the user role in Redux when the component mounts
  useEffect(() => {
    dispatch(setUserRole('teacher'));
  }, [dispatch]);

  // Redirect to login if user is not authenticated
  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  if (!user) {
    return null; // or a loading spinner
  }

  return (
    <div className="flex min-h-screen bg-[#F4FAFC]">
      {/* Teacher Sidebar */}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        
        {/* Page Content */}
        <main className="ml-[15px] mt-[24px] mr-[22px] flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default TeacherLayout;
