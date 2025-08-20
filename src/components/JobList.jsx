import React, { useEffect, useMemo, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchJobs, incrementPage } from "../features/jobs/jobSlice";
import { Grid, Typography, Button, Stack, Paper } from "@mui/material";
import JobSkeleton from "./JobSkeleton";
import JobCard from "./JobCard";
import { AnimatePresence } from "framer-motion";

const JobList = React.memo(({ view = "grid" }) => {
  const dispatch = useDispatch();
  const { jobs, loading, hasMore, page } = useSelector((state) => state.jobs);
  const search = useSelector((state) => state.filters.search);
  const location = useSelector((state) => state.filters.location);
  const tags = useSelector((state) => state.filters.tags);
  const jobTypes = useSelector((state) => state.filters.jobTypes);
  const remote = useSelector((state) => state.filters.remote);

  // Build API params from filters and page
  const buildApiParams = useCallback(() => {
    const params = { page };
    if (search) params.search = search;
    if (location) params.location = location;
    if (tags && tags.length > 0) params.tags = tags.join(",");
    if (jobTypes && jobTypes.length > 0) params.job_types = jobTypes.join(",");
    if (remote === "remote") params.remote = true;
    else if (remote === "onsite") params.remote = false;
    return params;
  }, [search, location, tags, jobTypes, remote, page]);

  useEffect(() => {
    dispatch(fetchJobs(buildApiParams()));
  }, [
    dispatch,
    page,
    search,
    location,
    tags,
    jobTypes,
    remote,
    buildApiParams,
  ]);

  const handleLoadMore = useCallback(() => {
    dispatch(incrementPage());
  }, [dispatch]);

  // Filtering and sorting
  const sortBy = "date";
  const sortOrder = "desc";

  const filteredJobs = useMemo(() => {
    let filtered = jobs;
    filtered = filtered.filter((j) => j.title && j.company_name);
    // Remote filter
    if (remote === "remote") {
      filtered = filtered.filter((j) => j.remote === true);
    } else if (remote === "onsite") {
      filtered = filtered.filter((j) => j.remote === false);
    }
    // Tag-based filtering: only show jobs that include all selected tags
    if (tags && tags.length > 0) {
      filtered = filtered.filter((j) => {
        if (!Array.isArray(j.tags)) return false;
        return tags.every((tag) => j.tags.includes(tag));
      });
    }
    // Job type filtering: only show jobs that include all selected job types
    if (jobTypes && jobTypes.length > 0) {
      filtered = filtered.filter((j) => {
        if (!Array.isArray(j.job_types)) return false;
        return jobTypes.every((jt) => j.job_types.includes(jt));
      });
    }
    // Location filtering: only show jobs that match the selected location (case-insensitive substring match)
    if (location && location.trim() !== "") {
      const loc = location.trim().toLowerCase();
      filtered = filtered.filter(
        (j) =>
          typeof j.location === "string" &&
          j.location.toLowerCase().includes(loc)
      );
    }
    // Search filtering: only show jobs that match the search term in title, company, or description
    if (search && search.trim() !== "") {
      const s = search.trim().toLowerCase();
      filtered = filtered.filter((j) => {
        const title = (j.title || "").toLowerCase();
        const company = (j.company_name || "").toLowerCase();
        const desc = (j.description || "").toLowerCase();
        return title.includes(s) || company.includes(s) || desc.includes(s);
      });
    }
    return filtered;
  }, [jobs, remote, tags, jobTypes, location, search]);

  const sortedJobs = useMemo(() => {
    let arr = [...filteredJobs];
    if (sortBy === "date") {
      arr.sort((a, b) => {
        const da = new Date(a.created_at);
        const db = new Date(b.created_at);
        return sortOrder === "asc" ? da - db : db - da;
      });
    } else if (sortBy === "company") {
      arr.sort((a, b) => {
        if (!a.company_name || !b.company_name) return 0;
        return sortOrder === "asc"
          ? a.company_name.localeCompare(b.company_name)
          : b.company_name.localeCompare(a.company_name);
      });
    } else if (sortBy === "title") {
      arr.sort((a, b) => {
        if (!a.title || !b.title) return 0;
        return sortOrder === "asc"
          ? a.title.localeCompare(b.title)
          : b.title.localeCompare(a.title);
      });
    }
    return arr;
  }, [filteredJobs, sortBy, sortOrder]);

  const jobCards = useMemo(
    () =>
      view === "grid"
        ? sortedJobs.map((job) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={4}
              key={job.slug}
              sx={{ display: "flex" }}
            >
              <Paper
                elevation={3}
                sx={{
                  p: 2,
                  borderRadius: 3,
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "stretch",
                  minHeight: 220,
                }}
              >
                <JobCard job={job} />
              </Paper>
            </Grid>
          ))
        : sortedJobs.map((job) => (
            <Stack
              key={job.slug}
              direction="row"
              alignItems="flex-start"
              spacing={2}
              sx={{
                border: 1,
                borderColor: "grey.200",
                borderRadius: 2,
                p: 2,
                bgcolor: "background.paper",
                minHeight: 120,
                width: "100%",
              }}
            >
              <JobCard job={job} />
            </Stack>
          )),
    [sortedJobs, view]
  );

  return (
    <>
      {loading ? (
        <JobSkeleton view={view} />
      ) : sortedJobs.length === 0 ? (
        <Typography sx={{ mt: 4 }}>No jobs found.</Typography>
      ) : view === "grid" ? (
        <Grid
          container
          spacing={3}
          direction="row"
          wrap="wrap"
          sx={{ mt: 2, alignItems: "stretch" }}
        >
          <AnimatePresence>{jobCards}</AnimatePresence>
        </Grid>
      ) : (
        <Stack spacing={2} sx={{ mt: 2 }}>
          <AnimatePresence>{jobCards}</AnimatePresence>
        </Stack>
      )}
      {hasMore && !loading && sortedJobs.length > 0 && (
        <Button variant="outlined" onClick={handleLoadMore} sx={{ mt: 2 }}>
          Load More
        </Button>
      )}
    </>
  );
});

export default JobList;
