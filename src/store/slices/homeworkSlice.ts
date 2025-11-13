import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios, { AxiosError } from "axios";
import type { RootState } from "../store";
import { api } from "@/lib/apiClient";
import { CATEGORY_ICONS, GRADIENT_COLORS } from "@/lib/utils";

// Types based on your API response
interface TestCase {
    input: string;
    output: string;
}

interface HomeworkMetadata {
    test_cases: TestCase[];
    [key: string]: unknown;
}

interface Chapter {
    chapter_id: string;
    module_id: string;
    chapter_name: string;
    description: string;
    capacity: number;
    updated_at: string;
    created_at: string;
}

interface Course {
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
}

interface Creator {
    full_name: string;
    email: string;
}

interface Homework {
    homework_id: string;
    course_id: string;
    chapter_id: string;
    title: string;
    description: string;
    instructions: string | null;
    resources: unknown | null;
    max_score: number | null;
    start_date: string;
    end_date: string | null;
    allow_late: boolean;
    late_penalty: number | null;
    type: "CODE_EXERCISE" | "ASSIGNMENT" | "QUIZ" | "PROJECT";
    language: string;
    starter_code: string;
    metadata: HomeworkMetadata;
    reward_points: number;
    created_by: string;
    created_at: string;
    updated_at: string;
    chapter: Chapter;
    course: Course;
    creator: Creator;
}

interface StudentHomework {
    id: string;
    homework_id: string;
    student_id: string;
    status: "PENDING" | "IN_PROGRESS" | "SUBMITTED" | "GRADED" | "LATE";
    submitted_at: string | null;
    submitted_data: unknown | null;
    score: number | null;
    feedback: string | null;
    graded_by_id: string | null;
    graded_at: string | null;
    created_at: string;
    updated_at: string;
    homework: Homework;
}

// Structured homework for UI display - EXPORTED for use in other files
export interface StructuredHomework {
    id: string;
    homework_id: string;
    student_id: string;
    title: string;
    subtitle: string;
    status: "PENDING" | "IN_PROGRESS" | "SUBMITTED" | "GRADED" | "LATE";
    reward_points: number;
    dueDate: string | null;
    completedStudents: string;
    category: string;
    difficulty: string;
    difficultyLabel: string;
    xp: number;
    rating: number;
    icon: string;
    images: {
        main: string;
    };
    bgColor: string;
}

interface HomeworkState {
    homeworks: StructuredHomework[]; // Changed to StructuredHomework
    currentHomework: StudentHomework | null;
    isLoading: boolean;
    isSubmitting: boolean;
    error: string | null;
    lastFetched: number | null;
    filters: {
        status?: "PENDING" | "IN_PROGRESS" | "SUBMITTED" | "GRADED" | "LATE" | "ALL";
        courseId?: string;
    };
}

const initialState: HomeworkState = {
    homeworks: [],
    currentHomework: null,
    isLoading: false,
    isSubmitting: false,
    error: null,
    lastFetched: null,
    filters: {
        status: "ALL",
    },
};

// Async thunks
export const fetchStudentHomeworks = createAsyncThunk(
    "homework/fetchStudentHomeworks",
    async (studentId: string, { rejectWithValue }) => {
        try {
            const res = await api.get(`/api/student/${studentId}/homework`);
            console.log("Fetched homeworks:", res.data);

            // FIX: Changed 'any' to 'StudentHomework'
            const structuredData: StructuredHomework[] = res.data.data.map((item: StudentHomework, index: number) => {
                // Normalize category to a known key for CATEGORY_ICONS and provide a safe fallback
                const rawCategory = item?.homework?.course?.category_id;
                const categoryKey = typeof rawCategory === "string" ? (rawCategory.toLowerCase() as keyof typeof CATEGORY_ICONS) : "science";
                const icon = CATEGORY_ICONS[categoryKey] ?? CATEGORY_ICONS.science;

                return {
                    id: item.id,
                    homework_id: item.homework_id,
                    student_id: item.student_id,
                    title: item.homework.title,
                    subtitle: item.homework.description,
                    status: item.status,
                    reward_points: item.homework.reward_points,
                    dueDate: item.homework.end_date,
                    completedStudents: "15,234", // Added comma
                    category: item.homework.course.course_name || "Science", // Use course_name instead of category
                    difficulty: item.homework.course.difficulty,
                    difficultyLabel: item.homework.course.difficulty.toUpperCase(),
                    xp: item.homework.reward_points * 10, // Calculate from reward points
                    rating: 4.9, // TODO: Get from backend
                    icon,
                    images: { main: icon },
                    bgColor: GRADIENT_COLORS[index % GRADIENT_COLORS.length]
                };
            });

            return {
                homeworks: structuredData || [],
                timestamp: Date.now(),
            };
        } catch (err: unknown) {
            if (axios.isAxiosError(err) && err.response) {
                return rejectWithValue(err.response.data?.message || "Failed to fetch homeworks");
            }
            return rejectWithValue("Failed to fetch homeworks");
        }
    }
);

export const fetchHomeworkById = createAsyncThunk(
    "homework/fetchHomeworkById",
    async ({ studentId, homeworkId }: { studentId: string; homeworkId: string }, { rejectWithValue }) => {
        try {
            const res = await api.get(`/api/student/${studentId}/homework/${homeworkId}`);
            return res.data?.data || null;
        } catch (err: unknown) {
            if (axios.isAxiosError(err) && err.response) {
                return rejectWithValue(err.response.data?.message || "Failed to fetch homework");
            }
            return rejectWithValue("Failed to fetch homework");
        }
    }
);

export const submitHomework = createAsyncThunk(
    "homework/submitHomework",
    async (
        {
            studentId,
            homeworkId,
            submittedData,
        }: {
            studentId: string;
            homeworkId: string;
            submittedData: unknown;
        },
        { rejectWithValue }
    ) => {
        try {
            const res = await api.post(`/api/student/${studentId}/homework/${homeworkId}/submit`, {
                submitted_data: submittedData,
            });
            return res.data?.data || null;
        } catch (err: unknown) {
            if (axios.isAxiosError(err) && err.response) {
                return rejectWithValue(err.response.data?.message || "Failed to submit homework");
            }
            return rejectWithValue("Failed to submit homework");
        }
    }
);

export const updateHomeworkStatus = createAsyncThunk(
    "homework/updateStatus",
    async (
        {
            studentId,
            homeworkId,
            status,
        }: {
            studentId: string;
            homeworkId: string;
            status: "IN_PROGRESS" | "SUBMITTED";
        },
        { rejectWithValue }
    ) => {
        try {
            const res = await api.patch(`/api/student/${studentId}/homework/${homeworkId}`, {
                status,
            });
            return res.data?.data || null;
        } catch (err: unknown) {
            if (axios.isAxiosError(err) && err.response) {
                return rejectWithValue(err.response.data?.message || "Failed to update homework status");
            }
            return rejectWithValue("Failed to update homework status");
        }
    }
);

export const saveHomeworkProgress = createAsyncThunk(
    "homework/saveProgress",
    async (
        {
            studentId,
            homeworkId,
            progressData,
        }: {
            studentId: string;
            homeworkId: string;
            progressData: unknown;
        },
        { rejectWithValue }
    ) => {
        try {
            const res = await api.patch(`/api/student/${studentId}/homework/${homeworkId}/progress`, {
                submitted_data: progressData,
                status: "IN_PROGRESS",
            });
            return res.data?.data || null;
        } catch (err: unknown) {
            if (axios.isAxiosError(err) && err.response) {
                return rejectWithValue(err.response.data?.message || "Failed to save progress");
            }
            return rejectWithValue("Failed to save progress");
        }
    }
);

const homeworkSlice = createSlice({
    name: "homework",
    initialState,
    reducers: {
        setCurrentHomework: (state, action: PayloadAction<StudentHomework | null>) => {
            state.currentHomework = action.payload;
        },

        clearCurrentHomework: (state) => {
            state.currentHomework = null;
        },

        setFilters: (
            state,
            action: PayloadAction<{
                status?: "PENDING" | "IN_PROGRESS" | "SUBMITTED" | "GRADED" | "LATE" | "ALL";
                courseId?: string;
            }>
        ) => {
            state.filters = { ...state.filters, ...action.payload };
        },

        clearFilters: (state) => {
            state.filters = { status: "ALL" };
        },

        setError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload;
        },

        clearError: (state) => {
            state.error = null;
        },

        // Optimistic update for status changes
        updateHomeworkStatusLocally: (
            state,
            action: PayloadAction<{ homeworkId: string; status: StructuredHomework["status"] }>
        ) => {
            const homework = state.homeworks.find((hw) => hw.homework_id === action.payload.homeworkId);
            if (homework) {
                homework.status = action.payload.status;
            }
            if (state.currentHomework?.homework_id === action.payload.homeworkId) {
                state.currentHomework.status = action.payload.status;
            }
        },
    },
    extraReducers: (builder) => {
        // Fetch all student homeworks
        builder
            .addCase(fetchStudentHomeworks.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchStudentHomeworks.fulfilled, (state, action) => {
                state.homeworks = action.payload.homeworks;
                state.lastFetched = action.payload.timestamp;
                state.isLoading = false;
                state.error = null;
            })
            .addCase(fetchStudentHomeworks.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            });

        // Fetch homework by ID
        builder
            .addCase(fetchHomeworkById.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchHomeworkById.fulfilled, (state, action) => {
                state.currentHomework = action.payload;
                state.isLoading = false;
                state.error = null;
            })
            .addCase(fetchHomeworkById.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            });

        // Submit homework
        builder
            .addCase(submitHomework.pending, (state) => {
                state.isSubmitting = true;
                state.error = null;
            })
            .addCase(submitHomework.fulfilled, (state, action) => {
                const submittedHomework = action.payload;
                if (submittedHomework) {
                    // Update in homeworks array - update status only
                    const index = state.homeworks.findIndex(
                        (hw) => hw.homework_id === submittedHomework.homework_id
                    );
                    if (index !== -1) {
                        state.homeworks[index].status = submittedHomework.status;
                    }
                    // Update current homework if it matches
                    if (state.currentHomework?.homework_id === submittedHomework.homework_id) {
                        state.currentHomework = submittedHomework;
                    }
                }
                state.isSubmitting = false;
                state.error = null;
            })
            .addCase(submitHomework.rejected, (state, action) => {
                state.isSubmitting = false;
                state.error = action.payload as string;
            });

        // Update homework status
        builder
            .addCase(updateHomeworkStatus.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(updateHomeworkStatus.fulfilled, (state, action) => {
                const updatedHomework = action.payload;
                if (updatedHomework) {
                    const index = state.homeworks.findIndex(
                        (hw) => hw.homework_id === updatedHomework.homework_id
                    );
                    if (index !== -1) {
                        state.homeworks[index].status = updatedHomework.status;
                    }
                    if (state.currentHomework?.homework_id === updatedHomework.homework_id) {
                        state.currentHomework = updatedHomework;
                    }
                }
                state.isLoading = false;
                state.error = null;
            })
            .addCase(updateHomeworkStatus.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            });

        // Save homework progress
        builder
            .addCase(saveHomeworkProgress.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(saveHomeworkProgress.fulfilled, (state, action) => {
                const updatedHomework = action.payload;
                if (updatedHomework) {
                    const index = state.homeworks.findIndex(
                        (hw) => hw.homework_id === updatedHomework.homework_id
                    );
                    if (index !== -1) {
                        state.homeworks[index].status = updatedHomework.status;
                    }
                    if (state.currentHomework?.homework_id === updatedHomework.homework_id) {
                        state.currentHomework = updatedHomework;
                    }
                }
                state.isLoading = false;
                state.error = null;
            })
            .addCase(saveHomeworkProgress.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            });
    },
});

export const {
    setCurrentHomework,
    clearCurrentHomework,
    setFilters,
    clearFilters,
    setError,
    clearError,
    updateHomeworkStatusLocally,
} = homeworkSlice.actions;

// Selectors
export const selectAllHomeworks = (state: RootState) => state.homework.homeworks;
export const selectCurrentHomework = (state: RootState) => state.homework.currentHomework;
export const selectHomeworkLoading = (state: RootState) => state.homework.isLoading;
export const selectHomeworkSubmitting = (state: RootState) => state.homework.isSubmitting;
export const selectHomeworkError = (state: RootState) => state.homework.error;
export const selectHomeworkFilters = (state: RootState) => state.homework.filters;
export const selectLastFetched = (state: RootState) => state.homework.lastFetched;

// Memoized selectors for filtered data
export const selectFilteredHomeworks = (state: RootState) => {
    const { homeworks, filters } = state.homework;

    let filtered = [...homeworks];

    if (filters.status && filters.status !== "ALL") {
        filtered = filtered.filter((hw) => hw.status === filters.status);
    }

    // Note: courseId filter won't work with StructuredHomework since it doesn't have course_id
    // You may need to add course_id to StructuredHomework if you need this filter

    return filtered;
};

export const selectHomeworksByStatus = (status: StructuredHomework["status"]) => (state: RootState) => {
    return state.homework.homeworks.filter((hw) => hw.status === status);
};

// Note: This selector won't work with StructuredHomework - commented out
// export const selectHomeworksByCourse = (courseId: string) => (state: RootState) => {
//     return state.homework.homeworks.filter((hw) => hw.homework.course_id === courseId);
// };

export const selectPendingHomeworks = (state: RootState) => {
    return state.homework.homeworks.filter((hw) => hw.status === "PENDING");
};

export const selectInProgressHomeworks = (state: RootState) => {
    return state.homework.homeworks.filter((hw) => hw.status === "IN_PROGRESS");
};

export const selectSubmittedHomeworks = (state: RootState) => {
    return state.homework.homeworks.filter((hw) => hw.status === "SUBMITTED");
};

export const selectGradedHomeworks = (state: RootState) => {
    return state.homework.homeworks.filter((hw) => hw.status === "GRADED");
};

// Statistics selectors - Note: score is not in StructuredHomework
export const selectHomeworkStats = (state: RootState) => {
    const homeworks = state.homework.homeworks;

    return {
        total: homeworks.length,
        pending: homeworks.filter((hw) => hw.status === "PENDING").length,
        inProgress: homeworks.filter((hw) => hw.status === "IN_PROGRESS").length,
        submitted: homeworks.filter((hw) => hw.status === "SUBMITTED").length,
        graded: homeworks.filter((hw) => hw.status === "GRADED").length,
        late: homeworks.filter((hw) => hw.status === "LATE").length,
        // averageScore and totalPoints can't be calculated from StructuredHomework
        // You need to use currentHomework or add score to StructuredHomework
        averageScore: 0,
        totalPoints: 0,
    };
};

export default homeworkSlice.reducer;