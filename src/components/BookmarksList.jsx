import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearBookmarks } from "../features/bookmarks/bookmarkSlice";
import { Grid, Typography, Button, Stack } from "@mui/material";
import BookmarkButton from "./BookmarkButton";

import { useCallback } from "react";
// ...existing code...
const BookmarksList = React.memo(() => {
  const bookmarks = useSelector((state) => state.bookmarks);
  const dispatch = useDispatch();

  if (bookmarks.length === 0) {
    return <Typography sx={{ mt: 4 }}>No bookmarked jobs yet.</Typography>;
  }

  return (
    <>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 2 }}
      >
        <Typography variant="h5">Bookmarked Jobs</Typography>
        <Button
          variant="outlined"
          color="secondary"
          onClick={() => dispatch(clearBookmarks())}
        >
          Clear All
        </Button>
      </Stack>
      <Grid container spacing={2}>
        {bookmarks.map((job) => (
          <Grid item xs={12} sm={6} md={4} key={job.slug}>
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
                <Typography variant="h6">{job.title}</Typography>
                <BookmarkButton job={job} />
              </Stack>
              <Typography variant="subtitle1">{job.company_name}</Typography>
              <Typography variant="body2">{job.location}</Typography>
              <Typography variant="body2">
                {job.remote ? "Remote" : "On-site"}
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap">
                {job.tags &&
                  job.tags.map((tag) => (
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
            </Stack>
          </Grid>
        ))}
      </Grid>
    </>
  );
});

export default BookmarksList;
