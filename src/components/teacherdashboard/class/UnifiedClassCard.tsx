"use client"

import { Clock, Star } from "lucide-react"
import { useState, useMemo } from "react"
import ClassDetailModal from "./class-detail-modal"
import SessionSummaryModal from "./session-summary-modal"

export type Level = '1 to 1' | 'Group'
export type ClassType = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert'

export interface UnifiedClassCardProps {
  // Common props
  id: number
  title: string
  
  // Upcoming class specific
  time?: string
  startAt?: string
  students?: number
  level?: Level
  classType?: ClassType
  onReschedule?: (id: number) => void
  
  // Completed class specific
  instructor?: string
  dateLabel?: string
  isoDate?: string
  durationLabel?: string
  durationMin?: number
  rating?: number
  
  // Shared
  description?: string
  onViewDetails?: (id: number) => void
  duration?: string
  
  // Component variant
  variant: 'upcoming' | 'completed'
}

// Get class type styles based on class type
const getClassTypeStyles = (type: ClassType) => {
  switch (type) {
    case 'Beginner':
      return 'bg-[#32C8094D] text-[#32C809] ';
    case 'Intermediate':
      return 'bg-[#0600C41C] text-[#0700C4] ';
    case 'Advanced':
      return 'bg-[#B27A0021] text-[#B27A00] ';
    case 'Expert':
      return 'bg-[#E81E2521] text-[#C40007] ';
    default:
      return 'bg-red-50 text-red-600 ';
  }
};

// Utility functions
function formatDate(iso?: string) {
  if (!iso) return ''
  const dt = new Date(iso)
  return new Intl.DateTimeFormat('en-IN', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(dt)
}

function formatDuration(min?: number) {
  if (min === undefined || min === null) return ''
  return `${min} min`
}

function getTimeLabel(time?: string, startAt?: string) {
  if (time) return time
  if (!startAt) return ''
  
  const dt = new Date(startAt)
  const now = new Date()
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const startOfTarget = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate())
  const diffDays = Math.round((startOfTarget.getTime() - startOfToday.getTime()) / (1000 * 60 * 60 * 24))
  const hhmm = new Intl.DateTimeFormat('en-IN', { 
    hour: 'numeric', 
    minute: '2-digit', 
    hour12: true 
  }).format(dt)
  
  if (diffDays === 0) return `Today, ${hhmm}`
  if (diffDays === 1) return `Tomorrow, ${hhmm}`
  return `${new Intl.DateTimeFormat('en-IN', { weekday: 'short' }).format(dt)}, ${hhmm}`
}

export default function UnifiedClassCard({
  id,
  title,
  // Upcoming
  time,
  startAt,
  students = 0,
  level = 'Group',
  classType = 'Beginner',
  onReschedule,
  // Completed
  instructor = '',
  dateLabel,
  isoDate,
  duration,
  durationLabel,
  durationMin,
  rating = 0,
  // Shared
  description = '',
  onViewDetails,
  // Variant
  variant = 'upcoming'
}: UnifiedClassCardProps) {
  const [showDetail, setShowDetail] = useState(false)
  const [showSummary, setShowSummary] = useState(false)
  
  // Format data based on props
  const formattedTime = useMemo(() => getTimeLabel(time, startAt), [time, startAt])
  const formattedDate = useMemo(() => dateLabel || formatDate(isoDate), [dateLabel, isoDate])
  const formattedDuration = useMemo(() => {
    return duration || durationLabel || formatDuration(durationMin);
  }, [duration, durationLabel, durationMin])
  
  // Sample data for popups - you can customize this as needed
  const classData = useMemo(() => ({
    title,
    description: description || `${title} - ${variant === 'upcoming' ? 'Upcoming session' : 'Completed session'}`,
    date: variant === 'upcoming' ? formattedTime : formattedDate, // Add this line
    dateTime: variant === 'upcoming' ? formattedTime : formattedDate,
    duration: formattedDuration,
    student: {
      name: "Student Name",
      grade: "10",
      homeworkStatus: 'Submitted' as const
    },
    students: Array(4).fill(0).map((_, i) => ({
      name: `Student ${i + 1}`,
      status: 'Submitted' as const,
      homeworkStatus: 'Submitted' as const
    })),
    summary: "Excellent session covering key concepts. Student demonstrated strong understanding.",
    objectives: [
      `Understand ${title} basics`,
      `Apply key concepts`,
      "Solve practice problems"
    ],
    feedback: {
      text: "Very clear explanations! The session was very helpful.",
      rating: rating
    },
    rating
  }), [title, description, formattedTime, formattedDate, formattedDuration, rating, variant])

  const handleReschedule = () => {
    if (onReschedule) onReschedule(id)
  }

  const handleViewDetails = () => {
    if (variant === 'upcoming') {
      setShowDetail(true)
    } else {
      setShowSummary(true)
    }
    if (onViewDetails) onViewDetails(id)
  }

  const handleClosePopup = () => {
    setShowDetail(false)
    setShowSummary(false)
  }

  // Render upcoming class card
  if (variant === 'upcoming') {
    return (
      <>
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          {/* Time */}
          <div className="flex items-center gap-2 text-gray-500 mb-3">
            <Clock className="w-4 h-4" />
            <span className="text-sm">{formattedTime}</span>
          </div>

          {/* Title */}
          <h3 className="text-xl font-semibold text-gray-900 mb-1">{title}</h3>

          {/* Student info */}
          <p className="text-sm text-gray-600 mb-4">
            with {students} {students === 1 ? 'student' : 'students'}
          </p>

          {/* Avatar and tags */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex gap-2">
              <span className="px-3 py-1 rounded-full border border-gray-300 text-xs font-medium text-gray-700 bg-white">
                {level}
              </span>
              <span className={`px-3 py-1 rounded-full text-xs font-medium  ${getClassTypeStyles(classType)}`}>
                {classType}
              </span>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleReschedule}
              className="flex-1 px-4 py-2 rounded-lg border border-gray-900 text-gray-900 font-medium hover:bg-gray-50 transition-colors"
            >
              Reschedule
            </button>
            <button
              onClick={handleViewDetails}
              className="flex-1 px-4 py-2 rounded-lg bg-gray-900 text-white font-medium hover:bg-gray-800 transition-colors"
            >
              View details
            </button>
          </div>
        </div>

        {/* Detail Modal */}
        {showDetail && (
          <ClassDetailModal
            variant={level === '1 to 1' ? '1-on-1' : 'group'}
            onClose={handleClosePopup}
            classData={{
              ...classData,
              student: level === '1 to 1' ? {
                name: 'Student Name',
                grade: 'Grade 10',
                submitted: true
              } : undefined,
              students: level === 'Group' ? Array(4).fill(0).map((_, i) => ({
                name: `Student ${i + 1}`,
                grade: `Grade ${9 + (i % 3)}`,
                submitted: true
              })) : undefined
            }}
          />
        )}
      </>
    )
  }

  // Render completed class card
  return (
    <>
      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
        {/* Header with tags and rating */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-2">
            <span className="px-3 py-1 rounded-full bg-gray-100 text-xs font-medium text-gray-700">
              {level === '1 to 1' ? '1-on-1' : 'Group'}
            </span>
            {classType && (
              <span className={`px-3 py-1 rounded-full text-xs font-medium  ${getClassTypeStyles(classType)}`}>
                {classType}
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium text-gray-900">
              {rating.toFixed(1)}/5
            </span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-900 mb-1">{title}</h3>

        {/* Instructor */}
        {instructor && <p className="text-sm text-gray-600 mb-2">with {instructor}</p>}

        {/* Date and duration */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          {formattedDate && <span>{formattedDate}</span>}
          {formattedDate && formattedDuration && <span>•</span>}
          {formattedDuration && <span>{formattedDuration}</span>}
        </div>

        {/* View details button */}
        <button 
          onClick={handleViewDetails}
          className="w-full px-4 py-3 rounded-lg bg-gray-900 text-white font-medium hover:bg-gray-800 transition-colors"
        >
          View details
        </button>
      </div>

      {/* Summary Modal */}
      {showSummary && (
        <SessionSummaryModal
          variant={level === '1 to 1' ? '1-on-1' : 'group'}
          onClose={() => setShowSummary(false)}
          classData={{
            ...classData,
            student: level === '1 to 1' ? {
              name: 'Student Name',
              submitted: true
            } : undefined,
            students: level === 'Group' ? Array(4).fill(0).map((_, i) => ({
              name: `Student ${i + 1}`,
              submitted: true
            })) : undefined,
            summary: "Excellent session covering key concepts. Student demonstrated strong understanding.",
            objectives: [
              `Understand ${title} basics`,
              `Apply key concepts`,
              "Solve practice problems"
            ],
            feedback: {
              text: "Very clear explanations! The session was very helpful.",
              rating: rating
            }
          }}
        />
      )}
    </>
  )
}

// Export convenience components for each variant
export const UpcomingClassCard = (props: Omit<UnifiedClassCardProps, 'variant'>) => (
  <UnifiedClassCard {...props} variant="upcoming" />
)

export const CompletedClassCard = (props: Omit<UnifiedClassCardProps, 'variant'>) => (
  <UnifiedClassCard {...props} variant="completed" />
)
