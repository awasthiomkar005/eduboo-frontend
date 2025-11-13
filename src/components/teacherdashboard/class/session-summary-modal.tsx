"use client"

import { X, Clock, Users, Star } from "lucide-react"
import { FC } from "react"
import Image from "next/image"
import CompletedIcon from "@/assets/completed.svg"

interface SessionSummaryModalProps {
  variant?: "1-on-1" | "group"
  onClose: () => void
  classData: {
    title: string
    description: string
    date: string
    duration: string
    rating: number
    student?: {
      name: string
      submitted: boolean
    }
    students?: Array<{
      name: string
      submitted: boolean
    }>
    summary: string
    objectives: string[]
    feedback: {
      text: string
      rating: number
    }
  }
}

const SessionSummaryModal: FC<SessionSummaryModalProps> = ({ 
  variant = "group", 
  onClose, 
  classData 
}) => {
  const isGroup = variant === "group"
  const students = isGroup 
    ? classData.students || []
    : classData.student ? [classData.student] : []

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-8 py-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold text-gray-900">{classData.title}</h1>
                <span className="bg-gray-200 text-gray-700 text-sm font-medium px-3 py-1 rounded-full">
                  {isGroup ? 'Group' : '1-on-1'}
                </span>
                <span className="bg-teal-100 text-teal-700 text-sm font-medium px-3 py-1 rounded-full">
                  Completed
                </span>
              </div>
              <p className="text-gray-500 mt-1">{classData.description}</p>
            </div>
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 p-2 transition-colors"
              aria-label="Close modal"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-2 gap-8 p-8">
          {/* Left Side */}
          <div className="space-y-8">
            {/* Info Row - Date, Duration, Attendance, Rating */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-gray-600 mb-2">Date</h3>
                <div className="flex items-center gap-2 text-gray-900 font-semibold">
                  <Clock size={18} className="text-gray-600" />
                  <span>{classData.date}</span>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-600 mb-2">Duration</h3>
                <div className="flex items-center gap-2 text-gray-900 font-semibold">
                  <Clock size={18} className="text-gray-600" />
                  <span>{classData.duration}</span>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-600 mb-2">Attendance</h3>
                <div className="flex items-center gap-2 text-gray-900 font-semibold">
                  <Users size={18} className="text-gray-600" />
                  <span>Present</span>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-600 mb-2">Rating</h3>
                <div className="flex items-center gap-2">
                  <Star size={18} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-gray-900 font-semibold">{classData.rating}/5</span>
                </div>
              </div>
            </div>

            {/* Students */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Students</h3>
              <div className={isGroup ? "space-y-3 max-h-64 overflow-y-auto pr-2" : "space-y-3"}>
                {students.map((student, idx) => (
                  <div
                    key={idx}
                    className="bg-gray-50 rounded-lg p-4 flex items-center justify-between hover:bg-gray-100 transition"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-10 h-10 rounded-full bg-gray-600 text-white flex items-center justify-center font-semibold text-sm flex-shrink-0">
                        {student.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{student.name}</p>
                        <p className="text-sm text-gray-500 flex items-center gap-1">
                          <span>Homework:</span>
                          <Image 
                            src={CompletedIcon} 
                            alt="Completed" 
                            width={14} 
                            height={14} 
                            className="flex-shrink-0"
                          />
                          <span>Submitted</span>
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="space-y-8">
            {/* Session Summary */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Session Summary</h3>
              <p className="text-gray-600 leading-relaxed">
                {classData.summary}
              </p>
            </div>

            {/* Learning Objectives Covered */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Learning Objectives Covered</h3>
              <div className="space-y-3">
                {classData.objectives.map((objective, index) => (
                  <ObjectiveItem key={index} title={objective} />
                ))}
              </div>
            </div>

            {/* Student Feedback */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Student Feedback</h3>
              <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-teal-500 flex gap-3">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-1 h-16 bg-teal-500 rounded-full" />
                </div>
                <div>
                  <p className="text-gray-600 italic">&ldquo;{classData.feedback.text}&rdquo;</p>
                  <div className="flex gap-1 mt-2">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={16} 
                        className={`${i < classData.feedback.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const ObjectiveItem = ({ title }: { title: string }) => {
  return (
    <div className="flex items-center gap-3 text-gray-700">
      <Image 
        src={CompletedIcon} 
        alt="Completed" 
        width={20} 
        height={20} 
        className="text-teal-500 flex-shrink-0"
      />
      <span className="font-medium">{title}</span>
    </div>
  )
}

export default SessionSummaryModal
