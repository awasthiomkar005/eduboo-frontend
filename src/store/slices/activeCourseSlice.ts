import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

export interface LearningObjective {
  Learning_objective_id: string;
  course_id: string;
  description: string;
  icon_url: string;
  created_at: string;
  updated_at: string;
}

export interface Chapter {
  chapter_id: string;
  chapter_name: string;
  description: string;
  capacity: number;
  created_at: string;
  updated_at: string;
}

export interface Module {
  module_id: string;
  module_title: string;
  duration: number;
  module_description: string;
  student_note_link: string;
  teacher_note_link: string;
  PPT_link: string;
  created_at: string;
  updated_at: string;
  chapters: Chapter[];
}

export interface CoursePricing {
  pricing_id: string;
  country_id: string;
  course_id: string;
  category_id: string;
  base_price: number;
  discounted_price: number;
  current_price: number;
  currency: string;
  discount_percentage: number;
  tax_rate: number;
  price_factor: string;
  effective_from: string;
  effective_until: string;
  is_active: boolean;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface Category {
  category_id: string;
  category_name: string;
  category_description: string;
  category_image: string;
  created_at: string;
}

export interface Assignment {
  assignment_id: string;
  course_id: string;
  module_id: string;
  title: string;
  description: string;
  instructions: string | null;
  resources: string | null;
  max_score: number | null;
  start_date: string;
  end_date: string | null;
  allow_late: boolean;
  late_penalty: number | null;
  type: string;
  language: string | null;
  starter_code: string | null;
  metadata: [];
  reward_points: number;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface Course {
  course_id: string;
  course_name: string;
  category_id: string;
  course_description: string;
  course_content: string;
  course_image: string;
  difficulty: string;
  course_duration: string;
  language: string;
  min_age: string;
  max_age: string;
  created_at: string;
  updated_at: string;
  category: Category;
  modules: Module[];
  learning_objectives: LearningObjective[];
  course_pricing: CoursePricing[];
  assignments: Assignment[];
}

interface CoursesState {
  courses: Course[];
  selectedCourse: Course | null;
  loading: boolean;
  error: string | null;
}

const initialState: CoursesState = {
  courses: [],
  selectedCourse: null,
  loading: false,
  error: null,
};

// Async thunk for fetching purchased courses
export const fetchPurchasedCourses = createAsyncThunk(
  'courses/fetchPurchasedCourses',
  async (_, { rejectWithValue }) => {
    try {
      console.log('Fetching purchased courses from:', `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/courses/getPurchasedCourses`);
      
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/courses/getPurchasedCourses`,
        {
          method: "GET",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
        }
      );

      console.log('Response status:', response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('HTTP error details:', errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('API response data:', data);

      if (data.success && data.data) {
        console.log('Courses fetched successfully:', data.data.length);
        return data.data;
      } else {
        console.error('API returned error:', data.message);
        throw new Error(data.message || 'Failed to fetch courses');
      }
    } catch (error) {
      console.error('Fetch courses error:', error);
      return rejectWithValue(
        error instanceof Error ? error.message : 'An error occurred while fetching courses'
      );
    }
  }
);

const activeCourseSlice = createSlice({
  name: 'activeCourse',
  initialState,
  reducers: {
    setSelectedCourse: (state, action: PayloadAction<string>) => {
      const course = state.courses.find(course => course.course_id === action.payload);
      if (course) {
        state.selectedCourse = course;
      }
    },
    clearError: (state) => {
      state.error = null;
    },
    clearCourses: (state) => {
      state.courses = [];
      state.selectedCourse = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPurchasedCourses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPurchasedCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.courses = action.payload;
        state.error = null;
        
        // Auto-select first course if none selected
        if (action.payload.length > 0 && !state.selectedCourse) {
          state.selectedCourse = action.payload[0];
        }
      })
      .addCase(fetchPurchasedCourses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setSelectedCourse, clearError, clearCourses } = activeCourseSlice.actions;
export default activeCourseSlice.reducer;