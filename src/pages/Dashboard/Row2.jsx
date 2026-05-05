import React, { use } from "react";
import { Stack, Box, Grid } from "@mui/material";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { LineChart } from "@mui/x-charts/LineChart";
import DownloadIcon from "@mui/icons-material/Download";
import { useTheme } from "@mui/material";
import Row2Card from "./Row2Card";

import LineCharts from "../LineChart/LineCharts";

const xData = [1, 2, 3, 4, 5, 6];

const recentTransactionsData = [
  {
    title: "Online Cart",
    name: "Mostafa Ahmed",
    date: "01/01/2023",
    salary: "1000",
  },
  {
    title: "ofline Cart",
    name: "Mohamed Ali",
    date: "21/11/2022",
    salary: "900",
  },
  {
    title: "Online Cart",
    name: "Mostafa Ahmed",
    date: "01/01/2023",
    salary: "1000",
  },
  {
    title: "ofline Cart",
    name: "Mohamed Ali",
    date: "21/11/2022",
    salary: "900",
  },
  {
    title: "Online Cart",
    name: "Mostafa Ahmed",
    date: "01/01/2023",
    salary: "1000",
  },
  {
    title: "ofline Cart",
    name: "Mohamed Ali",
    date: "21/11/2022",
    salary: "900",
  },
  {
    title: "Online Cart",
    name: "Mostafa Ahmed",
    date: "01/01/2023",
    salary: "1000",
  },
  {
    title: "ofline Cart",
    name: "Mohamed Ali",
    date: "21/11/2022",
    salary: "900",
  },
  {
    title: "Online Cart",
    name: "Mostafa Ahmed",
    date: "01/01/2023",
    salary: "1000",
  },
  {
    title: "ofline Cart",
    name: "Mohamed Ali",
    date: "21/11/2022",
    salary: "900",
  },
];

const Row2 = ({ title, name, date, salary }) => {
  const theme = useTheme();
  return (
    <Grid container spacing={2}>
      {/* "left" */}
      <Grid
        size={{ xs: 12, md: 8 }}
        sx={{
          bgcolor: "rgba(255, 255, 255, 0.13)",
          p: 2,
          borderRadius: 1,
          boxShadow: 3,
        }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 2,
          }}>
          <Typography
            variant="h6"
            fontWeight={"bold"}
            color={theme.palette.secondary.main}>
            Revenue Generated
          </Typography>
          <DownloadIcon />
        </Box>
        <Box>
          <LineCharts isDashboard={false} />
        </Box>
      </Grid>
      {/* ======================================================================= */}
      {/* "Right" */}
      <Grid
        size={{ xs: 12, md: 4 }}
        sx={{
          backgroundColor: theme.palette.background.default,
          // backgroundColor: "red",
          p: 2,
          borderRadius: 1,
          boxShadow: 3,
        }}>
        <Stack
          textAlign={"center"}
          direction={"column"}
          alignItems={"start"}
          justifyContent={"space-between"}>
          <Typography
            alignItems={"start"}
            mb={3}
            bgcolor={theme.palette.background.paper}
            variant="h6"
            color={theme.palette.secondary.main}
            fontWeight={"bold"}>
            Recent Transactions
          </Typography>
          {/* ======================================================= */}
          <Box
            sx={{
              width: "100%",
              height: "300px",
              overflowY: "auto",
              "&::-webkit-scrollbar": {
                width: "0.4em",
              },
              "&::-webkit-scrollbar-track": {
                backgroundColor: "transparent",
              },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: "gray",
                borderRadius: "6px",
              },
              "&::-webkit-scrollbar-thumb:hover": {
                backgroundColor: "rgba(128, 128, 128, 0.838)",
              },
            }}>
            {recentTransactionsData.map((transaction, index) => (
              <Row2Card
                key={index}
                title={transaction.title}
                name={transaction.name}
                date={transaction.date}
                salary={transaction.salary}
              />
            ))}
          </Box>
        </Stack>
      </Grid>
    </Grid>
  );
};

export default Row2;
