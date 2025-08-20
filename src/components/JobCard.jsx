import { motion } from "framer-motion";
import React, { useMemo } from "react";
import { Stack, Typography, Button, Box } from "@mui/material";
import BookmarkButton from "./BookmarkButton";
import PropTypes from "prop-types";

// Helper to strip HTML tags and limit length
function cleanDescription(html, maxLength = 160) {
  if (!html) return "";
  const tmp = document.createElement("div");
  tmp.innerHTML = html;
  let text = tmp.textContent || tmp.innerText || "";
  if (text.length > maxLength) text = text.slice(0, maxLength) + "...";
  return text;
}

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (isNaN(d)) return "";
  return d.toLocaleDateString();
}

const JobCard = React.memo(({ job }) => {
  // Memoize derived values for extra optimization
  const title = useMemo(() => job.title || "Untitled", [job.title]);
  const company = useMemo(
    () => job.company_name || "Unknown Company",
    [job.company_name]
  );
  const location = useMemo(() => job.location || "N/A", [job.location]);
  const remote = useMemo(
    () =>
      job.remote === true ? "Remote" : job.remote === false ? "On-site" : "",
    [job.remote]
  );
  const tags = useMemo(
    () => (Array.isArray(job.tags) ? job.tags : []),
    [job.tags]
  );
  const description = useMemo(
    () => cleanDescription(job.description),
    [job.description]
  );
  const createdAt = useMemo(() => formatDate(job.created_at), [job.created_at]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3 }}
    >
      <Stack
        sx={{
          border: 1,
          borderColor: "grey.200",
          borderRadius: 2,
          p: 2,
          bgcolor: "background.paper",
          minHeight: 200,
        }}
        spacing={1}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Typography variant="h6">{title}</Typography>
          <BookmarkButton job={job} />
        </Stack>
        <Typography variant="subtitle1">{company}</Typography>
        <Typography variant="body2">{location}</Typography>
        <Typography variant="body2">{remote}</Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap">
          {tags.map((tag) => (
            <Typography
              key={tag}
              variant="caption"
              color="primary"
              sx={{ mr: 1 }}
            >
              #{tag}
            </Typography>
          ))}
        </Stack>
        {description && (
          <Box sx={{ mt: 1 }}>
            <Typography variant="body2" color="text.secondary">
              {description}
            </Typography>
          </Box>
        )}
        {createdAt && (
          <Typography variant="caption" color="text.disabled">
            {createdAt}
          </Typography>
        )}
        {job.url && (
          <Button
            variant="contained"
            color="primary"
            href={job.url}
            target="_blank"
            rel="noopener noreferrer"
            sx={{ mt: 1 }}
          >
            Apply Now
          </Button>
        )}
      </Stack>
    </motion.div>
  );
});

JobCard.propTypes = {
  job: PropTypes.object.isRequired,
};

export default JobCard;
