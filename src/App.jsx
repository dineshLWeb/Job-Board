export default App;
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar.jsx";
import JobList from "./components/JobList.jsx";
import FilterBar from "./components/FilterBar.jsx";
import ViewToggle from "./components/ViewToggle.jsx";
import React, { useState } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "./theme";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import BookmarksList from "./components/BookmarksList.jsx";
import JobDetail from "./components/JobDetail.jsx";

function JobListPage() {
  const [view, setView] = useState("grid");
  return (
    <>
      <FilterBar />
      <ViewToggle view={view} setView={setView} />
      <JobList view={view} />
    </>
  );
}

function BookmarksPage() {
  return <BookmarksList />;
}

function JobDetailPage() {
  return <JobDetail />;
}

function NotFoundPage() {
  return <div>404 - Page Not Found</div>;
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <NavBar />
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<JobListPage />} />
          <Route path="/bookmarks" element={<BookmarksPage />} />
          <Route path="/job/:id" element={<JobDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </ErrorBoundary>
    </ThemeProvider>
  );
}
