import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addBookmark,
  removeBookmark,
} from "../features/bookmarks/bookmarkSlice";
import { IconButton, Tooltip } from "@mui/material";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";

const BookmarkButton = ({ job }) => {
  const dispatch = useDispatch();
  const bookmarks = useSelector((state) => state.bookmarks);
  const isBookmarked = bookmarks.some((b) => b.slug === job.slug);

  const handleToggle = () => {
    if (isBookmarked) {
      dispatch(removeBookmark(job.slug));
    } else {
      dispatch(addBookmark(job));
    }
  };

  return (
    <Tooltip title={isBookmarked ? "Remove Bookmark" : "Add Bookmark"}>
      <IconButton
        onClick={handleToggle}
        color={isBookmarked ? "primary" : "default"}
        sx={{ p: 1 }}
      >
        {isBookmarked ? <BookmarkIcon /> : <BookmarkBorderIcon />}
      </IconButton>
    </Tooltip>
  );
};

export default BookmarkButton;
