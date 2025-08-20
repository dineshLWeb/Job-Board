import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  search: "",
  remote: "all", // all | remote | onsite
  location: "",
  tags: [],
  jobTypes: [], // now supports multiple job types
};

const filterSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setSearch(state, action) {
      state.search = action.payload;
    },
    setRemote(state, action) {
      state.remote = action.payload;
    },
    setLocation(state, action) {
      state.location = action.payload;
    },
    setTags(state, action) {
      state.tags = action.payload;
    },
    setJobTypes(state, action) {
      state.jobTypes = action.payload;
    },
    clearFilters() {
      return initialState;
    },
  },
});

export const {
  setSearch,
  setRemote,
  setLocation,
  setTags,
  setJobTypes,
  clearFilters,
} = filterSlice.actions;
export default filterSlice.reducer;
