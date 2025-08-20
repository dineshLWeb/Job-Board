import React, { useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Button, Typography, Stack, Chip, Box } from "@mui/material";
import BookmarkButton from "./BookmarkButton";

const JobDetail = React.memo(() => {
  const { id } = useParams();
  const navigate = useNavigate();
  const jobs = useSelector((state) => state.jobs.jobs);
  const bookmarks = useSelector((state) => state.bookmarks);
  const job =
    jobs.find((j) => j.slug === id) || bookmarks.find((j) => j.slug === id);

  if (!job) {
    return (
      <Box sx={{ mt: 4 }}>
        <Typography variant="h6">Job not found.</Typography>
        <Button sx={{ mt: 2 }} variant="outlined" onClick={() => navigate(-1)}>
          Go Back
        </Button>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        mt: 4,
        p: 3,
        border: 1,
        borderColor: "grey.200",
        borderRadius: 2,
        bgcolor: "background.paper",
        maxWidth: 700,
        mx: "auto",
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h4">{job.title}</Typography>
        <BookmarkButton job={job} />
      </Stack>
      <Typography variant="h6" sx={{ mt: 1 }}>
        {job.company_name}
      </Typography>
      <Typography variant="body1">
        {job.location} {job.remote ? "(Remote)" : ""}
      </Typography>
      <Stack direction="row" spacing={1} sx={{ my: 2 }}>
        {job.tags &&
          job.tags.map((tag) => <Chip key={tag} label={tag} size="small" />)}
      </Stack>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        {job.created_at ? new Date(job.created_at).toLocaleDateString() : ""}
      </Typography>
      <Box sx={{ mb: 2 }}>
        <div dangerouslySetInnerHTML={{ __html: job.description }} />
      </Box>
      <Button
        variant="contained"
        color="primary"
        href={job.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        Apply Now
      </Button>
    </Box>
  );
});

export default JobDetail;
