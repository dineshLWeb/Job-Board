import React from "react";
import { AppBar, Toolbar, Typography, Box, Button } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import BookmarkNavButton from "./BookmarkNavButton";

import { useMemo, useCallback } from "react";
// ...existing code...
const NavBar = React.memo(() => {
  const location = useLocation();
  return (
    <AppBar position="static" color="primary">
      <Toolbar>
        <Typography
          variant="h6"
          component={Link}
          to="/"
          sx={{
            color: "inherit",
            textDecoration: "none",
            flexGrow: 1,
            fontWeight: 700,
            letterSpacing: 1,
          }}
        >
          Job Board
        </Typography>
        <Box>
          <Button
            color="inherit"
            component={Link}
            to="/"
            sx={{ fontWeight: location.pathname === "/" ? "bold" : "normal" }}
          >
            Jobs
          </Button>
          <Button
            color="inherit"
            component={Link}
            to="/bookmarks"
            sx={{
              fontWeight:
                location.pathname === "/bookmarks" ? "bold" : "normal",
            }}
          >
            Bookmarks
          </Button>
          <BookmarkNavButton />
        </Box>
      </Toolbar>
    </AppBar>
  );
});

export default NavBar;
