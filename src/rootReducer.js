import { combineReducers } from "@reduxjs/toolkit";
import jobs from "./features/jobs/jobSlice";
import filters from "./features/filters/filterSlice";
import bookmarks from "./features/bookmarks/bookmarkSlice";

const rootReducer = combineReducers({
  jobs,
  filters,
  bookmarks,
});

export default rootReducer;
