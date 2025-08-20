import React from "react";
import { useSelector } from "react-redux";
import { Badge, IconButton } from "@mui/material";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import { useNavigate } from "react-router-dom";

const BookmarkNavButton = () => {
  const bookmarks = useSelector((state) => state.bookmarks);
  const navigate = useNavigate();

  return (
    <IconButton
      color="inherit"
      onClick={() => navigate("/bookmarks")}
      sx={{ ml: 1 }}
    >
      <Badge badgeContent={bookmarks.length} color="secondary">
        <BookmarkIcon />
      </Badge>
    </IconButton>
  );
};

export default BookmarkNavButton;
