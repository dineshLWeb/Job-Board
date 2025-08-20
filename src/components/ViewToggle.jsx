import React, { useCallback } from "react";
import {
  IconButton,
  Tooltip,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import ViewModuleIcon from "@mui/icons-material/ViewModule";
import ViewListIcon from "@mui/icons-material/ViewList";

const ViewToggle = React.memo(({ view, setView }) => {
  const handleChange = useCallback(
    (event, nextView) => {
      if (nextView !== null) setView(nextView);
    },
    [setView]
  );
  return (
    <ToggleButtonGroup
      value={view}
      exclusive
      onChange={handleChange}
      size="small"
      sx={{ mb: 1 }}
    >
      <ToggleButton
        value="grid"
        aria-label="Grid View"
        sx={{
          bgcolor: view === "grid" ? "primary.main" : "inherit",
          color: view === "grid" ? "white" : "inherit",
        }}
      >
        <Tooltip title="Grid View">
          <ViewModuleIcon />
        </Tooltip>
      </ToggleButton>
      <ToggleButton
        value="list"
        aria-label="List View"
        sx={{
          bgcolor: view === "list" ? "primary.main" : "inherit",
          color: view === "list" ? "white" : "inherit",
        }}
      >
        <Tooltip title="List View">
          <ViewListIcon />
        </Tooltip>
      </ToggleButton>
    </ToggleButtonGroup>
  );
});

export default ViewToggle;
