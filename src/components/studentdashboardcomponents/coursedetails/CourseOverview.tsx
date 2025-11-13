import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { setSelectedCourse, LearningObjective } from '@/store/slices/activeCourseSlice';

const colorPalette = [
  "bg-gradient-to-br from-amber-400 to-amber-600",
  "bg-gradient-to-br from-orange-400 to-orange-600",
  "bg-gradient-to-br from-cyan-500 to-cyan-700",
  "bg-gradient-to-br from-fuchsia-600 to-fuchsia-800",
  "bg-gradient-to-br from-red-500 to-red-700",
  "bg-gradient-to-br from-blue-400 to-blue-600",
  "bg-gradient-to-br from-emerald-400 to-emberald-600",
  "bg-gradient-to-br from-purple-400 to-purple-600",
  "bg-gradient-to-br from-pink-400 to-pink-600",
];

interface CourseOverviewProps {
  courseId?: string;
}

const CourseOverview: React.FC<CourseOverviewProps> = ({ courseId }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const dispatch = useDispatch();
  const { courses, selectedCourse, loading: reduxLoading, error: reduxError } = useSelector((state: RootState) => state.activeCourse);
  
  const params = useParams();
  const currentCourseId = courseId || params.courseId as string;

  useEffect(() => {
    // Don't process if courseId is not available yet
    if (!currentCourseId) {
      setError('No course ID provided');
      setLoading(false);
      return;
    }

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
    const foundCourse = courses.find(course => course.course_id === currentCourseId);
    
    if (foundCourse) {
      console.log('✅ Found course for overview:', foundCourse.course_name);
      // Set the selected course in Redux
      dispatch(setSelectedCourse(currentCourseId));
      setError(null);
    } else {
      console.log('❌ Course not found in purchased courses');
      setError('Course not found in your purchased courses');
    }

    setLoading(false);
  }, [currentCourseId, courses, reduxLoading, reduxError, dispatch]);

  // Optional: Add a separate useEffect for debugging if needed
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.log('🔍 CourseOverview Debug:', {
        currentCourseId,
        coursesCount: courses?.length,
        selectedCourse: selectedCourse?.course_name,
        reduxLoading,
        reduxError
      });
    }
  }, [currentCourseId, courses?.length, selectedCourse?.course_name, reduxLoading, reduxError]);

  const getColorByIndex = (index: number): string =>
    colorPalette[index % colorPalette.length];

  const chunkObjectives = (
    objectives: LearningObjective[],
    chunkSize: number = 2
  ) => {
    const chunks = [];
    for (let i = 0; i < objectives.length; i += chunkSize) {
      chunks.push(objectives.slice(i, i + chunkSize));
    }
    return chunks;
  };

  const ObjectiveCard: React.FC<{ objective: LearningObjective; index: number }> = ({
    objective,
    index,
  }) => {
    const color = getColorByIndex(index);

    return (
      <div className="flex items-start gap-3 group hover:transform hover:scale-[1.02] transition-all duration-300">
        {/* Number indicator */}
        <div
          className={`flex-shrink-0 w-12 h-12 ${color} rounded-tl-xl rounded-tr-xl rounded-br-xl flex items-center justify-center shadow-md transition-all duration-300 group-hover:shadow-lg relative overflow-hidden`}
        >
          <div className="absolute inset-0 bg-white/10" />
          <span className="text-white text-sm font-semibold relative z-10">
            {(index + 1).toString().padStart(2, '0')}
          </span>
        </div>

        {/* Content card */}
        <div className="flex-1 min-w-0">
          <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 group-hover:border-gray-200 p-3 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 to-white/50" />
            <div className="relative z-10">
              <p className="text-gray-700 text-sm leading-relaxed tracking-wide">
                {objective.description}
              </p>
            </div>
            <div
              className={`absolute top-0 right-0 w-5 h-5 ${color} rounded-bl-full opacity-20`}
            />
          </div>
        </div>
      </div>
    );
  };

  // Use Redux loading state
  if (reduxLoading || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xs border border-gray-100 p-6">
            <div className="flex flex-col items-center justify-center space-y-3">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600" />
              <p className="text-gray-600 text-base font-medium">Loading course content...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Use Redux error state or local error state
  if (reduxError || error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xs border border-gray-100 p-6 text-center">
            <div className="w-14 h-14 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-7 h-7 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Error loading course</h3>
            <p className="text-gray-600 text-sm max-w-md mx-auto">{reduxError || error}</p>
          </div>
        </div>
      </div>
    );
  }

  // No Course Found State
  if (!selectedCourse) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xs border border-gray-100 p-6 text-center">
            <div className="w-14 h-14 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-7 h-7 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Course not found</h3>
            <p className="text-gray-600 text-sm">The requested course could not be found in your purchased courses.</p>
          </div>
        </div>
      </div>
    );
  }

  const objectiveChunks = chunkObjectives(selectedCourse.learning_objectives);

  return (
    <div className="min-h-screen ">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Course Description */}
        <div className="bg-white rounded-2xl shadow-xs border border-gray-100 p-6 hover:shadow-sm transition-shadow duration-300">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1.5 h-6 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full" />
            <h2 className="text-xl font-semibold text-gray-900">Course Description</h2>
          </div>
          <div className="prose prose-base max-w-none">
            <p className="text-gray-700 leading-relaxed text-sm lg:text-base">
              {selectedCourse.course_description || "No description available for this course."}
            </p>
          </div>
        </div>

        {/* Learning Objectives */}
        {selectedCourse.learning_objectives.length > 0 && (
          <div className="bg-white rounded-2xl shadow-xs border border-gray-100 p-6 hover:shadow-sm transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1.5 h-6 bg-gradient-to-b from-purple-500 to-purple-600 rounded-full" />
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-1">
                  Learning Objectives
                </h2>
              </div>
            </div>

            <div className="space-y-4 lg:space-y-6">
              {objectiveChunks.map((chunk, chunkIndex) => (
                <div
                  key={chunkIndex}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6"
                >
                  {chunk.map((objective, indexInChunk) => {
                    const globalIndex = chunkIndex * 2 + indexInChunk;
                    return (
                      <ObjectiveCard
                        key={objective.Learning_objective_id}
                        objective={objective}
                        index={globalIndex}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseOverview;