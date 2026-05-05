import React from "react";
import { Box, Typography } from "@mui/material";
const PageHeader = ({ title, caption }) => {
  return (
    <Box mb={2}>
      <Typography variant="h4" fontWeight="bold" color="primary.main">
        {title || "Dashboard"}
      </Typography>
      <Typography variant="subtitle1" color="text.secondary">
        {caption || "Welcome to your dashboard"}
      </Typography>
    </Box>
  );
};
export default PageHeader;
