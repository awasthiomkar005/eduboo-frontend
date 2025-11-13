import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { setSelectedCourse, Assignment } from '@/store/slices/activeCourseSlice';

const CourseAssignment: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  
  const dispatch = useDispatch();
  const { courses, selectedCourse, loading: reduxLoading, error: reduxError } = useSelector((state: RootState) => state.activeCourse);
  
  const params = useParams();
  const courseId = params.courseId as string;

  useEffect(() => {
    console.log('🔍 CourseAssignment Debug:', {
      courseId,
      coursesCount: courses?.length,
      selectedCourse: selectedCourse?.course_name,
      selectedCourseAssignments: selectedCourse?.assignments,
      reduxLoading,
      reduxError
    });

    // If Redux is still loading, wait
    if (reduxLoading) {
      setLoading(true);
      return;
    }

    // If there's a Redux error
    if (reduxError) {
      setLoading(false);
      setError(reduxError);
      return;
    }

    // If no courses found in Redux
    if (!courses || courses.length === 0) {
      setLoading(false);
      setError('No purchased courses found');
      return;
    }

    // Find the specific course by courseId
    const foundCourse = courses.find(course => course.course_id === courseId);
    
    if (foundCourse) {
      console.log('✅ Found course for assignments:', foundCourse.course_name);
      // Set the selected course in Redux
      dispatch(setSelectedCourse(courseId));
      setError(null);
    } else {
      console.log('❌ Course not found in purchased courses');
      setError('Course not found in your purchased courses');
    }

    setLoading(false);
  }, [
    courseId, 
    courses, 
    reduxLoading, 
    reduxError, 
    dispatch, 
    selectedCourse?.course_name
  ]);

  // Safe assignment extraction with proper type checking
  const getCourseAssignments = (): (Assignment & { course_name: string })[] => {
    if (!selectedCourse || !selectedCourse.assignments || !Array.isArray(selectedCourse.assignments)) {
      return [];
    }
    
    return selectedCourse.assignments.map(assignment => ({
      ...assignment,
      course_name: selectedCourse.course_name || 'Unknown Course'
    }));
  };

  const courseAssignments = getCourseAssignments();

  // Function to determine assignment status and tags
  const getAssignmentStatus = (assignment: Assignment & { course_name: string }) => {
    const now = new Date();
    const startDate = new Date(assignment.start_date);

    // Mock progress for demonstration - in real app, this would come from user progress data
    const mockProgress = Math.floor(Math.random() * 100);

    if (mockProgress > 0) {
      return {
        status: 'review' as const,
        tags: ['Review', 'Completed'],
        progress: mockProgress
      };
    } else if (now < startDate) {
      return {
        status: 'start' as const,
        tags: ['Start', 'Upcoming'],
        progress: 0
      };
    } else {
      return {
        status: 'start' as const,
        tags: ['Start', 'Pending'],
        progress: 0
      };
    }
  };

  // Function to determine tag styles based on tag type
  const getTagStyles = (tag: string, assignmentTags: string[]): React.CSSProperties => {
    const baseStyles: React.CSSProperties = {
      borderRadius: '16px',
      padding: '4px 12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '11px',
      fontWeight: 600,
      letterSpacing: '0.3px'
    };

    switch (tag.toLowerCase()) {
      case 'review':
        return {
          ...baseStyles,
          backgroundColor: '#10B981',
          color: 'white',
          boxShadow: '0 1px 2px rgba(16, 185, 129, 0.2)'
        };
      case 'completed':
        return {
          ...baseStyles,
          backgroundColor: '#ECFDF5',
          color: '#047857',
          border: '1px solid #D1FAE5'
        };
      case 'start':
        // Check if this start tag is with upcoming (yellow) or pending (red)
        if (assignmentTags.includes('Upcoming')) {
          return {
            ...baseStyles,
            backgroundColor: '#F59E0B',
            color: 'white',
            boxShadow: '0 1px 2px rgba(245, 158, 11, 0.2)'
          };
        } else {
          return {
            ...baseStyles,
            backgroundColor: '#EF4444',
            color: 'white',
            boxShadow: '0 1px 2px rgba(239, 68, 68, 0.2)'
          };
        }
      case 'pending':
        return {
          ...baseStyles,
          backgroundColor: '#FEF2F2',
          color: '#DC2626',
          border: '1px solid #FECACA'
        };
      case 'upcoming':
        return {
          ...baseStyles,
          backgroundColor: '#FFFBEB',
          color: '#D97706',
          border: '1px solid #FDE68A'
        };
      default:
        return baseStyles;
    }
  };

  // Function to format date
  const formatDate = (dateString: string): string => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch (error) {
      console.error('Invalid date format:', dateString);
      return 'Invalid Date';
    }
  };

  // Use Redux loading state
  if (reduxLoading || loading) {
    return (
      <div className="font-sans w-full space-y-4 sm:space-y-6 lg:space-y-8 py-2 sm:py-2 lg:py-2 px-2 sm:px-0">
        <div className="bg-white rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-lg sm:shadow-xl border border-gray-200/60">
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-3 text-gray-600">Loading Assignments...</span>
          </div>
        </div>
      </div>
    );
  }

  // Use Redux error state or local error state
  if (reduxError || error) {
    return (
      <div className="font-sans w-full space-y-4 sm:space-y-6 lg:space-y-8 py-2 sm:py-2 lg:py-2 px-2 sm:px-0">
        <div className="bg-white rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-lg sm:shadow-xl border border-gray-200/60">
          <div className="flex items-center justify-center py-8 text-red-600">
            <span>Error: {reduxError || error}</span>
          </div>
        </div>
      </div>
    );
  }

  // No Course Found State
  if (!selectedCourse) {
    return (
      <div className="font-sans w-full space-y-4 sm:space-y-6 lg:space-y-8 py-2 sm:py-2 lg:py-2 px-2 sm:px-0">
        <div className="bg-white rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-lg sm:shadow-xl border border-gray-200/60">
          <div className="flex items-center justify-center py-8 text-gray-600">
            <span>No course found. Please purchase this course to get started.</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div>
        <div className="space-y-3">
          {courseAssignments.length === 0 ? (
            <div className="font-sans w-full space-y-4 sm:space-y-6 lg:space-y-8 py-2  sm:py-2 lg:py-2 px-2 sm:px-0">
              <div className="bg-white rounded-2xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-lg sm:shadow-xl border border-gray-200/60">
                <div className="flex items-center justify-center py-8 text-gray-600">
                  No assignments found for this course.
                </div>
              </div>
            </div>
          ) : (
            courseAssignments.map((assignment) => {
              const statusInfo = getAssignmentStatus(assignment);

              return (
                <div
                  key={assignment.assignment_id}
                  className="border border-gray-200 rounded-2xl p-4 hover:shadow-md transition-all duration-200 bg-white hover:border-gray-300 group"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-start space-x-3">
                        <div className="flex-1">
                          <h3 className="text-base font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                            {assignment.title}
                          </h3>
                          <p className="text-gray-600 text-sm mt-1">
                            {assignment.description}
                          </p>
                          <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                            <span className="flex items-center">
                              <span className="mr-1">📅</span>
                              Started: {formatDate(assignment.start_date)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3 ml-4">
                      {/* Percentage indicator - only for review status */}
                      {statusInfo.status === 'review' && (
                        <div className="text-right">
                          <span className="text-3xl font-semibold mt-2 text-gray-900">
                            {statusInfo.progress}%
                          </span>
                        </div>
                      )}

                      {/* Tags */}
                      <div className="flex flex-col space-y-1.5 min-w-[100px]">
                        {statusInfo.tags.map((tag, index) => (
                          <div
                            key={index}
                            style={getTagStyles(tag, statusInfo.tags)}
                            className="transition-transform hover:scale-105"
                          >
                            {tag}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseAssignment;