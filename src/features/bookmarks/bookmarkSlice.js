import { createSlice } from "@reduxjs/toolkit";

const bookmarkSlice = createSlice({
  name: "bookmarks",
  initialState: [],
  reducers: {
    addBookmark(state, action) {
      if (!state.find((job) => job.slug === action.payload.slug)) {
        state.push(action.payload);
      }
    },
    removeBookmark(state, action) {
      return state.filter((job) => job.slug !== action.payload);
    },
    clearBookmarks() {
      return [];
    },
  },
});

export const { addBookmark, removeBookmark, clearBookmarks } =
  bookmarkSlice.actions;
export default bookmarkSlice.reducer;
