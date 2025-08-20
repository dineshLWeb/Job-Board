import React, { useState, useCallback, useEffect, useMemo } from "react";
import { useDispatch, useSelector, shallowEqual } from "react-redux";
import {
  setSearch,
  setRemote,
  setLocation,
  setTags,
  setJobTypes,
  clearFilters,
} from "../features/filters/filterSlice";
import { resetJobs, fetchJobs } from "../features/jobs/jobSlice";
import {
  TextField,
  Button,
  MenuItem,
  Chip,
  Stack,
  Select,
  InputLabel,
  FormControl,
  CircularProgress,
} from "@mui/material";
import axios from "../api";

// Memoized filter input components
const SearchFilter = React.memo(({ value, onChange }) => (
  <TextField
    label="Search jobs, companies, descriptions"
    value={value}
    onChange={onChange}
    variant="outlined"
    size="small"
    sx={{ minWidth: 220 }}
  />
));

const RemoteFilter = React.memo(({ value, onChange, options }) => (
  <FormControl size="small" sx={{ minWidth: 140 }}>
    <InputLabel>Remote</InputLabel>
    <Select value={value} label="Remote" onChange={onChange}>
      {options.map((opt) => (
        <MenuItem key={opt.value} value={opt.value}>
          {opt.label}
        </MenuItem>
      ))}
    </Select>
  </FormControl>
));

const LocationFilter = React.memo(({ value, onChange }) => (
  <TextField
    label="Location"
    value={value}
    onChange={onChange}
    variant="outlined"
    size="small"
    sx={{ minWidth: 140 }}
  />
));

const TagsFilter = React.memo(({ value, onChange, tagsList, loading }) => (
  <FormControl size="small" sx={{ minWidth: 180 }}>
    <InputLabel>Tags</InputLabel>
    <Select
      multiple
      value={value}
      onChange={onChange}
      label="Tags"
      renderValue={useCallback(
        (selected) => (
          <Stack direction="row" spacing={0.5} flexWrap="wrap">
            {selected.map((val) => (
              <Chip key={val} label={val} size="small" />
            ))}
          </Stack>
        ),
        []
      )}
      disabled={loading}
    >
      {loading ? (
        <MenuItem disabled>
          <CircularProgress size={18} sx={{ mr: 1 }} />
          Loading...
        </MenuItem>
      ) : (
        tagsList.map((tag) => (
          <MenuItem key={tag} value={tag}>
            {tag}
          </MenuItem>
        ))
      )}
    </Select>
  </FormControl>
));

const JobTypesFilter = React.memo(
  ({ value, onChange, jobTypesList, loading }) => (
    <FormControl size="small" sx={{ minWidth: 180 }}>
      <InputLabel>Job Types</InputLabel>
      <Select
        multiple
        value={value}
        onChange={onChange}
        label="Job Types"
        renderValue={useCallback(
          (selected) => (
            <Stack direction="row" spacing={0.5} flexWrap="wrap">
              {selected.map((val) => (
                <Chip key={val} label={val} size="small" />
              ))}
            </Stack>
          ),
          []
        )}
        disabled={loading}
      >
        {loading ? (
          <MenuItem disabled>
            <CircularProgress size={18} sx={{ mr: 1 }} />
            Loading...
          </MenuItem>
        ) : (
          jobTypesList.map((jt) => (
            <MenuItem key={jt} value={jt}>
              {jt}
            </MenuItem>
          ))
        )}
      </Select>
    </FormControl>
  )
);

const FilterBar = React.memo(function FilterBar() {
  const dispatch = useDispatch();
  const search = useSelector((state) => state.filters.search);
  const remote = useSelector((state) => state.filters.remote);
  const location = useSelector((state) => state.filters.location);
  const tags = useSelector((state) => state.filters.tags, shallowEqual);
  const jobTypes = useSelector((state) => state.filters.jobTypes, shallowEqual);
  const [searchInput, setSearchInput] = useState(search);
  const [debounceTimeout, setDebounceTimeout] = useState(null);
  const [jobTypesList, setJobTypesList] = useState([]);
  const [tagsList, setTagsList] = useState([]);
  const [loadingOptions, setLoadingOptions] = useState(true);
  const remoteOptions = useMemo(
    () => [
      { value: "all", label: "All Jobs" },
      { value: "remote", label: "Remote Only" },
      { value: "onsite", label: "On-Site Only" },
    ],
    []
  );

  useEffect(() => {
    let isMounted = true;
    setLoadingOptions(true);
    axios
      .get("/", { params: { page: 1 } })
      .then((res) => {
        const jobs = res.data.data || [];
        const tagsSet = new Set();
        const jobTypesSet = new Set();
        jobs.forEach((job) => {
          if (Array.isArray(job.tags)) {
            job.tags.forEach((tag) => tagsSet.add(tag));
          }
          if (Array.isArray(job.job_types)) {
            job.job_types.forEach((jt) => jobTypesSet.add(jt));
          }
        });
        if (isMounted) {
          setTagsList(Array.from(tagsSet).sort());
          setJobTypesList(Array.from(jobTypesSet).sort());
          setLoadingOptions(false);
        }
      })
      .catch(() => {
        if (isMounted) setLoadingOptions(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  // buildApiParams removed (unused)

  const handleSearchChange = useCallback(
    (e) => {
      setSearchInput(e.target.value);
      if (debounceTimeout) clearTimeout(debounceTimeout);
      const timeout = setTimeout(() => {
        dispatch(setSearch(e.target.value));
        dispatch(resetJobs());
      }, 300);
      setDebounceTimeout(timeout);
    },
    [debounceTimeout, dispatch]
  );

  const handleRemoteChange = useCallback(
    (e) => {
      dispatch(setRemote(e.target.value));
      dispatch(resetJobs());
    },
    [dispatch]
  );

  const handleLocationChange = useCallback(
    (e) => {
      dispatch(setLocation(e.target.value));
      dispatch(resetJobs());
    },
    [dispatch]
  );

  const handleTagsChange = useCallback(
    (e) => {
      dispatch(setTags(e.target.value));
      dispatch(resetJobs());
    },
    [dispatch]
  );

  const handleJobTypesChange = useCallback(
    (e) => {
      dispatch(setJobTypes(e.target.value));
      dispatch(resetJobs());
    },
    [dispatch]
  );

  const handleClear = useCallback(() => {
    dispatch(clearFilters());
    setSearchInput("");
    dispatch(resetJobs());
    dispatch(fetchJobs({ page: 1 }));
  }, [dispatch]);

  // Keep local searchInput in sync with Redux when filters are cleared externally
  useEffect(() => {
    setSearchInput(search || "");
  }, [search]);

  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={2}
      alignItems="center"
      sx={{ p: 2, bgcolor: "background.paper", borderRadius: 2, boxShadow: 1 }}
    >
      <SearchFilter value={searchInput} onChange={handleSearchChange} />
      <RemoteFilter
        value={remote}
        onChange={handleRemoteChange}
        options={remoteOptions}
      />
      <LocationFilter value={location} onChange={handleLocationChange} />
      <TagsFilter
        value={tags}
        onChange={handleTagsChange}
        tagsList={tagsList}
        loading={loadingOptions}
      />
      <JobTypesFilter
        value={jobTypes}
        onChange={handleJobTypesChange}
        jobTypesList={jobTypesList}
        loading={loadingOptions}
      />
      <Button
        variant="outlined"
        color="secondary"
        onClick={handleClear}
        sx={{ minWidth: 140 }}
      >
        Clear All Filters
      </Button>
    </Stack>
  );
});

export default FilterBar;
