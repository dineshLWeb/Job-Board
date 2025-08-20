import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../../api";

export const fetchJobs = createAsyncThunk(
  "jobs/fetchJobs",
  async (params, { rejectWithValue }) => {
    try {
      const response = await axios.get("/", { params });
      return response.data.data || [];
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const jobsSlice = createSlice({
  name: "jobs",
  initialState: {
    jobs: [],
    loading: false,
    error: null,
    hasMore: true,
    page: 1,
  },
  reducers: {
    resetJobs(state) {
      state.jobs = [];
      state.page = 1;
      state.hasMore = true;
      state.error = null;
    },
    incrementPage(state) {
      state.page += 1;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchJobs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.length === 0) {
          state.hasMore = false;
        } else if (state.page === 1) {
          state.jobs = action.payload; // Replace on first page (new filter)
        } else {
          state.jobs = [...state.jobs, ...action.payload]; // Append on load more
        }
      })
      .addCase(fetchJobs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch jobs";
      });
  },
});

export const { resetJobs, incrementPage } = jobsSlice.actions;
export default jobsSlice.reducer;
