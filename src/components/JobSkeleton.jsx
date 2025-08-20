import React from "react";
import { Skeleton, Grid, Stack } from "@mui/material";
import { motion } from "framer-motion";
// ...existing code...

const JobSkeleton = ({ view = "grid" }) => {
  if (view === "grid") {
    return (
      <Grid container spacing={2} sx={{ mt: 2 }}>
        {[...Array(6)].map((_, i) => (
          <Grid item xs={12} sm={6} md={4} key={i}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
            >
              <Skeleton
                variant="rectangular"
                height={140}
                sx={{ borderRadius: 2, mb: 1 }}
              />
              <Skeleton width="60%" sx={{ mb: 0.5 }} />
              <Skeleton width="40%" sx={{ mb: 0.5 }} />
              <Skeleton width="80%" />
            </motion.div>
          </Grid>
        ))}
      </Grid>
    );
  }
  return (
    <Stack spacing={2} sx={{ mt: 2 }}>
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
        >
          <Stack spacing={0.5}>
            <Skeleton
              variant="rectangular"
              height={80}
              sx={{ borderRadius: 2 }}
            />
            <Skeleton width="60%" />
            <Skeleton width="40%" />
            <Skeleton width="80%" />
          </Stack>
        </motion.div>
      ))}
    </Stack>
  );
};

export default JobSkeleton;
