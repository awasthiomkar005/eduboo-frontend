import type { StaticImageData } from "next/image"; // needed for SVG imports

export enum UserRole {
  STUDENT = 'Student',
  TEACHER = 'Teacher',
  ADMIN = 'Admin',
  SUPER_ADMIN = 'SuperAdmin',
}
export interface User {
  id: string
  email: string
  full_name: string
  role: 'SUPER_ADMIN' | 'STUDENT' | 'TEACHER' | 'ADMIN'
  avatar?: string
}

/**
 * Icon accepted by CourseData.
 * Can be a local StaticImageData import or an external URL string.
 */
export type CourseIcon = StaticImageData | string;

/**
 * UI shape used by the ActiveCourses component.
 */
export interface CourseData {
  id: string;
  title: string;
  type: "course" | "add";
  badge?: string;
  subtitle?: string;
  lessons?: string;
  progress: number; // 0-100
  progressLabel?: string;
  bgColor: string;
  icon: CourseIcon;
}


type QuizQuestion = {
  question_id: string;
  quiz_id: string;
  text: string;
  marks: number;
  option1: string;
  option2: string;
  option3: string;
  option4: string;
  correct_answer: number;
  created_at?: string;
};

export type Quiz = {
  quiz_id: string;
  title: string;
  description?: string;
  total_marks: number;
  questions?: QuizQuestion[];
};



/**
 * Props for the ActiveCourses component.
 */
export interface ActiveCoursesProps {
  className?: string;
  courses?: CourseData[]; // optional initial courses
  title?: string;
}

/**
 * DTO returned by backend for a purchased course.
 */
export type PurchasedCourseDto = {
  course_id: string;
  course_name: string;
  category_id?: string | null;
  course_description?: string | null;
  course_content?: string | null;
  course_image?: string | null;
  difficulty?: string | null;
  course_duration?: string | null;
  language?: string | null;
  min_age?: string | null;
  max_age?: string | null;
  teacher_id?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
};

/**
 * API response wrapper for purchased courses endpoint.
 */
export type PurchasedCoursesResponse = {
  success: boolean;
  message?: string;
  data: PurchasedCourseDto[];
};

// Login request - what data is sent to login API
export interface LoginRequest {
  identifier: string
  password: string
}
export interface PerformanceMetric {
  title: string;
  value: string;
  trend: "up" | "down";
  trendValue: string;
  trendLabel: string;
  icon: string | StaticImageData;
}
// Auth response - what your backend returns after successful login
export interface AuthResponse {
  user: User
  token: string
  refreshToken: string
}

// Signup request - payload for creating a new user account
export interface SignupRequest {
  full_name: string
  email: string
  password: string
  gender: string
  dob: string
  address: string
  country: string
  zone: string
  confirm_password: string
  date_of_birth: string
  role: string
  parentsName: string
  phone: string

}

// Auth state - structure of authentication state in Redux
export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
}

// Student interface - for future use
export interface Student {
  id: string
  name: string
  grade: number
  interests: string[]
  parentId: string
  createdAt: string
}

// Teacher interface - for future use
export interface Teacher {
  id: string
  name: string
  email: string
  avatar?: string
  specialization: string[]
  rating?: number
}

// Trial Class interface - for future use
export interface TrialClass {
  id: string
  studentId: string
  teacherId: string
  scheduledAt: string
  duration: number
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
  meetingUrl?: string
  aiTestTriggered: boolean
  teacher: Teacher
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  bgGradient: string;
  imageUrl?: StaticImageData | string;
}
