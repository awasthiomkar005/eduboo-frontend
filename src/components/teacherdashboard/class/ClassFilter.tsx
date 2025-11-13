'use client';

import { useState, useEffect } from 'react';
import { X, Check, ChevronDown, Sliders } from 'lucide-react';

export type ClassType = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
export type ClassLevel = '1 to 1' | 'Group';

export interface ClassItem {
  id: number;
  title: string;
  level: ClassLevel;
  classType: ClassType;
  time?: string;
  dateLabel?: string; // For completed classes
  students?: number;
  instructor?: string; // For completed classes
  duration?: string; // For completed classes
  rating?: number; // For completed classes
  [key: string]: unknown; // For any additional properties
}

interface ClassFilterProps {
  classes: ClassItem[];
  onFilterChange: (filteredClasses: ClassItem[]) => void;
}

export default function ClassFilter({ classes, onFilterChange }: ClassFilterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  const [selectedLevel, setSelectedLevel] = useState<ClassLevel | ''>('');
  const [selectedClassTypes, setSelectedClassTypes] = useState<ClassType[]>([]);
  const [isCourseDropdownOpen, setIsCourseDropdownOpen] = useState(false);
  const [isLevelDropdownOpen, setIsLevelDropdownOpen] = useState(false);
  const [isClassTypeDropdownOpen, setIsClassTypeDropdownOpen] = useState(false);

  // Get unique courses, levels, and class types from the classes array
  const allCourses = Array.from(new Set(classes.map(cls => cls.title)));
  const allLevels = Array.from(new Set(classes.map(cls => cls.level))) as ClassLevel[];
  const allClassTypes = Array.from(new Set(classes.map(cls => cls.classType))) as ClassType[];

  // Apply filters when they change
  useEffect(() => {
    if (!isOpen) return;
    
    let filtered = [...classes];
    
    // Filter by selected courses
    if (selectedCourses.length > 0) {
      filtered = filtered.filter(cls => selectedCourses.includes(cls.title));
    }
    
    // Filter by selected class types
    if (selectedClassTypes.length > 0) {
      filtered = filtered.filter(cls => selectedClassTypes.includes(cls.classType));
    }
    
    // Sort by selected level (if any)
    if (selectedLevel) {
      filtered.sort((a, b) => {
        if (a.level === selectedLevel && b.level !== selectedLevel) return -1;
        if (a.level !== selectedLevel && b.level === selectedLevel) return 1;
        return 0;
      });
    }
    
    onFilterChange(filtered);
  }, [selectedCourses, selectedLevel, selectedClassTypes, isOpen, classes, onFilterChange]);

  const toggleCourse = (course: string) => {
    setSelectedCourses(prev => 
      prev.includes(course) 
        ? prev.filter(c => c !== course) 
        : [...prev, course]
    );
  };

  const toggleClassType = (type: ClassType) => {
    setSelectedClassTypes(prev => 
      prev.includes(type)
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
  };

  const clearAllFilters = () => {
    setSelectedCourses([]);
    setSelectedLevel('');
    setSelectedClassTypes([]);
    onFilterChange(classes);
  };

  const applyFilters = () => {
    // The actual filtering happens in the useEffect above
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="w-10 h-10 rounded-lg bg-gray-900 text-white flex items-center justify-center hover:bg-gray-800 transition-colors ml-2"
      >
        <Sliders className="w-5 h-5" />
      </button>
    );
  }

  return (
    <div className="flex items-center gap-2 w-full">
      {/* Course Dropdown */}
      <div className="relative flex-1">
        <button 
          onClick={() => {
            setIsCourseDropdownOpen(!isCourseDropdownOpen);
            setIsLevelDropdownOpen(false);
            setIsClassTypeDropdownOpen(false);
          }}
          className="w-full flex items-center justify-between px-3 py-2 border border-gray-200 rounded-lg text-left text-sm bg-white"
        >
          <span>Course{selectedCourses.length > 0 ? ` (${selectedCourses.length})` : ''}</span>
          <ChevronDown className={`w-4 h-4 transition-transform ${isCourseDropdownOpen ? 'transform rotate-180' : ''}`} />
        </button>
        
        {isCourseDropdownOpen && (
          <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg py-1 max-h-60 overflow-y-auto">
            {allCourses.map(course => (
              <label key={course} className="flex items-center px-4 py-2 hover:bg-gray-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedCourses.includes(course)}
                  onChange={() => toggleCourse(course)}
                  className="rounded border-gray-300 text-gray-900 focus:ring-gray-900 mr-2"
                />
                {course}
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Level Dropdown */}
      <div className="relative flex-1">
        <button 
          onClick={() => {
            setIsLevelDropdownOpen(!isLevelDropdownOpen);
            setIsCourseDropdownOpen(false);
            setIsClassTypeDropdownOpen(false);
          }}
          className="w-full flex items-center justify-between px-3 py-2 border border-gray-200 rounded-lg text-left text-sm bg-white"
        >
          <span>Level{selectedLevel ? ' (1)' : ''}</span>
          <ChevronDown className={`w-4 h-4 transition-transform ${isLevelDropdownOpen ? 'transform rotate-180' : ''}`} />
        </button>
        
        {isLevelDropdownOpen && (
          <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg py-1">
            {allLevels.map(level => (
              <button
                key={level}
                onClick={() => {
                  setSelectedLevel(level === selectedLevel ? '' : level);
                  setIsLevelDropdownOpen(false);
                }}
                className={`w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center ${level === selectedLevel ? 'font-medium' : ''}`}
              >
                {level === selectedLevel && <Check className="w-4 h-4 mr-2" />}
                <span className={level === selectedLevel ? 'ml-2' : 'ml-6'}>{level}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Class Type Dropdown */}
      <div className="relative flex-1">
        <button 
          onClick={() => {
            setIsClassTypeDropdownOpen(!isClassTypeDropdownOpen);
            setIsCourseDropdownOpen(false);
            setIsLevelDropdownOpen(false);
          }}
          className="w-full flex items-center justify-between px-3 py-2 border border-gray-200 rounded-lg text-left text-sm bg-white"
        >
          <span>Class Type{selectedClassTypes.length > 0 ? ` (${selectedClassTypes.length})` : ''}</span>
          <ChevronDown className={`w-4 h-4 transition-transform ${isClassTypeDropdownOpen ? 'transform rotate-180' : ''}`} />
        </button>
        
        {isClassTypeDropdownOpen && (
          <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg py-1 max-h-60 overflow-y-auto">
            {allClassTypes.map(type => (
              <label key={type} className="flex items-center px-4 py-2 hover:bg-gray-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedClassTypes.includes(type)}
                  onChange={() => toggleClassType(type)}
                  className="rounded border-gray-300 text-gray-900 focus:ring-gray-900 mr-2"
                />
                {type}
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Apply Button */}
      <button
        onClick={applyFilters}
        className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium whitespace-nowrap"
      >
        Apply
      </button>

      {/* Clear Filter Link */}
      <button
        onClick={clearAllFilters}
        className="text-gray-500 hover:text-gray-700 text-sm font-medium whitespace-nowrap"
      >
        Clear Filter
      </button>

      {/* Close Button */}
      <button
        onClick={() => {
          setIsOpen(false);
          // Reset to previous state when closing without applying
          onFilterChange(classes);
        }}
        className="text-gray-400 hover:text-gray-500"
      >
        <X className="w-5 h-5" />
      </button>
    </div>
  );
}
