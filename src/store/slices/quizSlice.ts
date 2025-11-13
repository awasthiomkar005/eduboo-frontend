// src/store/slices/quizSlice.ts
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { RootState } from "@/store/store";
import {api} from "@/lib/apiClient";

/* Types */
interface Question {
  question_id: string;
  quiz_id: string;
  text: string;
  marks: number;
  option1: string;
  option2: string;
  option3: string;
  option4: string;
  correct_answer: number;
  created_at: string;
}

interface Course {
  course_id: string;
  course_name: string;
}

interface Module {
  module_id: string;
  course_id: string;
  module_title?: string;
  course?: Course;
}

interface Chapter {
  chapter_id: string;
  module_id: string;
  chapter_name?: string;
  module?: Module;
}

export interface Quiz {
  quiz_id: string;
  chapter_id?: string;
  module_id?: string;
  title: string;
  description?: string;
  type?: string;
  total_marks: number;
  created_at?: string;
  updated_at?: string;
  chapter?: Chapter;
  questions?: Question[];
}

/* slice state */
interface QuizState {
  quizzes: Quiz[];
  total: number;
  totalPages: number;
  loading: boolean;
  error: string | null;
}

const initialState: QuizState = {
  quizzes: [],
  total: 0,
  totalPages: 0,
  loading: false,
  error: null,
};

/* Thunk return and reject types */
type FetchQuizzesResult = {
  quizzes: Quiz[];
  total: number;
  totalPages: number;
};
type ThunkRejectValue = string;

const PAGE_SIZE = 9;

const handleApiError = (err: unknown): string => {
  if (err instanceof Error) return err.message;
  return "An unknown error occurred";
};

export const fetchQuizzes = createAsyncThunk<
  FetchQuizzesResult,
  void,
  { rejectValue: ThunkRejectValue }
>("quiz/fetchQuizzes", async (_, { rejectWithValue }) => {
  try {
    const resp = await api.get<{ success: boolean; message: string; data: Quiz[] }>(
      "/api/quizzes/purchased"
    );
    const quizzesArray = resp.data?.data ?? [];
    console.log("response of quizes is :", resp.data?.data)
    return {
      quizzes: quizzesArray,
      total: quizzesArray.length,
      totalPages: Math.max(1, Math.ceil(quizzesArray.length / PAGE_SIZE)),
    };
  } catch (err) {
    return rejectWithValue(handleApiError(err));
  }
});

const quizSlice = createSlice({
  name: "quiz",
  initialState,
  reducers: {
    clearError(state) {
      state.error = null;
    },
    setQuizzes(state, action: { payload: Quiz[] }) {
      state.quizzes = action.payload ?? [];
      state.total = state.quizzes.length;
      state.totalPages = Math.max(1, Math.ceil(state.total / PAGE_SIZE));
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuizzes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchQuizzes.fulfilled, (state, action) => {
        state.loading = false;
        state.quizzes = action.payload.quizzes;
        state.total = action.payload.total;
        state.totalPages = action.payload.totalPages;
      })
      .addCase(fetchQuizzes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? action.error.message ?? "Failed to fetch quizzes";
      });
  },
});

export const { clearError, setQuizzes } = quizSlice.actions;
export default quizSlice.reducer;
export const selectQuizState = (state: RootState) => state.quiz;
