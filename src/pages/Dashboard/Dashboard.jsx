import React from "react";
import Row1 from "./Row1";
import Row2 from "./Row2";
import Row3 from "./Row3";

import { styled } from "@mui/material/styles";
import Button from "@mui/material/Button";
import DownloadIcon from "@mui/icons-material/Download";
import { Stack } from "@mui/material";

const Dashboard = () => {
  return (
    <Stack spacing={2} sx={{ width: "100%"  , display: "grid" }}>
      <Button
        variant="contained"
        sx={{ textTransform: "capitalize" , width: "max-content" , justifySelf: "end" }}
        startIcon={<DownloadIcon />}
        onClick={() => {
          const link = document.createElement("a");
          link.href = "/report.pdf";
          link.download = "report.pdf";
          link.click();
        }}>
        Download Report
      </Button>

      <Row1 />
      <Row2 />
      <Row3 />
    </Stack>
  );
};

export default Dashboard;
