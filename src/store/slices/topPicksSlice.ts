import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

// Course interface for top picks
export interface TopPickCourse {
  course_id: string;
  course_name: string;
  category_id: string;
  course_description: string;
  course_content: string;
  course_image: string;
  difficulty: "beginner" | "intermediate" | "advance" | "expert";
  course_duration: string;
  language: string;
  min_age: string;
  max_age: string;
  course_type: string;
  created_at: string;
  updated_at: string;
  category: {
    category_id: string;
    category_name: string;
    category_description: string;
    category_image: string;
    created_at: string;
  };
  learning_objectives: Array<{
    Learning_objective_id: string;
    course_id: string;
    description: string;
    icon_url: string;
    created_at: string;
    updated_at: string;
  }>;
  teachers: Array<{
    teacher_id: string;
    days_of_week: string[];
  }>;
  salesCount: number;
  totalRevenue: number;
  coursePricing: {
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
    country: {
      country_id: string;
      country_name: string;
      country_code: string;
      iso_code: string;
      currency: string;
      zone_id: string | null;
      created_at: string;
      updated_at: string;
    };
  } | null;
}

interface TopPicksState {
  courses: TopPickCourse[];
  loading: boolean;
  error: string | null;
  countryName: string | null;
}

const initialState: TopPicksState = {
  courses: [],
  loading: false,
  error: null,
  countryName: null,
};

// Async thunk for fetching top selling courses
export const fetchTopSellingCourses = createAsyncThunk<
  TopPickCourse[],
  { countryName: string; limit?: number },
  { rejectValue: string }
>(
  "topPicks/fetchTopSelling",
  async ({ countryName, limit = 14 }, { rejectWithValue }) => {
    try {
      const highestLimit = Math.ceil(limit / 2);
      const lowestLimit = Math.floor(limit / 2);

      // Fetch both highest and lowest selling courses in parallel
      const [highestResponse, lowestResponse] = await Promise.all([
        axios.get(
          `${process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:5000"}/api/courses/top-picks/highest-selling`,
          {
            params: { countryName, limit: highestLimit },
          }
        ),
        axios.get(
          `${process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:5000"}/api/courses/top-picks/lowest-selling`,
          {
            params: { countryName, limit: lowestLimit },
          }
        ),
      ]);

      console.log("Highest selling courses:", highestResponse.data.data);
      console.log("Lowest selling courses:", lowestResponse.data.data);

      // Combine both arrays
      const combinedCourses: TopPickCourse[] = [];

      if (highestResponse.data.success && Array.isArray(highestResponse.data.data)) {
        combinedCourses.push(...highestResponse.data.data);
      }

      if (lowestResponse.data.success && Array.isArray(lowestResponse.data.data)) {
        combinedCourses.push(...lowestResponse.data.data);
      }

      console.log("Combined top picks courses:", combinedCourses);

      return combinedCourses;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(
          error.response?.data?.message || error.message || "Failed to fetch top picks"
        );
      }
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue("Failed to fetch top picks");
    }
  }
);

const topPicksSlice = createSlice({
  name: "topPicks",
  initialState,
  reducers: {
    clearTopPicks: (state) => {
      state.courses = [];
      state.error = null;
    },
    setCountryName: (state, action: PayloadAction<string>) => {
      state.countryName = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTopSellingCourses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTopSellingCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.courses = action.payload;
      })
      .addCase(fetchTopSellingCourses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearTopPicks, setCountryName } = topPicksSlice.actions;
export default topPicksSlice.reducer;
