"use client"

import { X, Clock, BookOpen, Download } from "lucide-react"
import { FC } from "react"

interface ClassDetailModalProps {
  variant?: "1-on-1" | "group"
  onClose: () => void
  classData: {
    title: string
    description: string
    dateTime: string
    duration: string
    student?: {
      name: string
      grade: string
      submitted: boolean
    }
    students?: Array<{
      name: string
      grade?: string
      submitted: boolean
    }>
  }
}

const ClassDetailModal: FC<ClassDetailModalProps> = ({ 
  variant = "1-on-1", 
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
            {/* Date & Time and Duration */}
            <div className="flex items-center justify-between gap-10">
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-2">Date & Time</h3>
                <div className="flex items-center gap-2 text-gray-900 font-semibold">
                  <Clock size={18} className="text-gray-600" />
                  <span>{classData.dateTime}</span>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-2">Duration</h3>
                <div className="flex items-center gap-2 text-gray-900 font-semibold">
                  <Clock size={18} className="text-gray-600" />
                  <span>{classData.duration}</span>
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
                    className="bg-gray-50 rounded-lg p-4 flex items-center gap-3 hover:bg-gray-100 transition"
                  >
                    <div className="w-10 h-10 rounded-full bg-gray-600 text-white flex items-center justify-center font-semibold text-sm flex-shrink-0">
                      {student.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{student.name}</p>
                      {student.grade ? (
                        <p className="text-sm text-gray-500">{student.grade}</p>
                      ) : (
                        <p className="text-sm text-gray-500 flex items-center gap-1">
                          <span>Homework:</span>
                          <svg className="w-3.5 h-3.5 text-teal-500" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span>Submitted</span>
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Description</h3>
              <p className="text-gray-600 leading-relaxed">
                {classData.description}
              </p>
            </div>
          </div>

          {/* Right Side */}
          <div className="space-y-8">
            {/* Materials & Resources */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Materials & Resources</h3>
              <div className="space-y-3">
                <ResourceItem title="Calculus Textbook Ch. 5" />
                <ResourceItem title="Practice Worksheet" />
                <ResourceItem title="Additional Resources" />
              </div>
            </div>

            {/* Homework Assignment */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Homework Assignment</h3>
              <div className="space-y-3">
                <ResourceItem title="Calculus Textbook Exercises" />
              </div>
            </div>

            {/* Teacher Notes */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Teacher Notes</h3>
              <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-red-500">
                <p className="text-gray-600">Student requested extra focus on word problems</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const ResourceItem = ({ title }: { title: string }) => {
  return (
    <div className="bg-gray-50 rounded-lg p-4 flex items-center justify-between hover:bg-gray-100 transition">
      <div className="flex items-center gap-3">
        <BookOpen size={20} className="text-gray-600" />
        <span className="text-gray-700 font-medium">{title}</span>
      </div>
      <button className="text-gray-400 hover:text-gray-600 p-1">
        <Download size={20} />
      </button>
    </div>
  )
}

export default ClassDetailModal
